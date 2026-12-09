import base64
import hashlib
import hmac
import re
import struct
import time
import unittest
from unittest.mock import patch

from app import create_app, db
from app.models import AccountSecurity, LoginSession, Message, TeamRoom, User
from app.routes import auth as auth_routes
from werkzeug.security import generate_password_hash


class AccountSecurityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = create_app('testing')
        cls.app.config.update(
            SMTP_HOST='mail.example.test',
            SMTP_FROM_EMAIL='security@example.test',
        )

    def setUp(self):
        with self.app.app_context():
            db.drop_all()
            db.create_all()
        self.client = self.app.test_client()

    def register(self):
        with patch.object(User, 'set_password', self.set_test_password):
            response = self.client.post('/api/auth/register', json={
                'email': 'student@example.test',
                'password': 'StrongPass123',
                'full_name': 'Test Student',
            })
        self.assertEqual(response.status_code, 201, response.json)
        return response.json

    @staticmethod
    def set_test_password(user, password):
        user.password_hash = generate_password_hash(password, method='pbkdf2:sha256:1000')

    @staticmethod
    def totp_code(secret):
        key = base64.b32decode(secret + '=' * (-len(secret) % 8))
        counter = int(time.time() // 30)
        digest = hmac.new(key, struct.pack('>Q', counter), hashlib.sha1).digest()
        offset = digest[-1] & 0x0F
        value = struct.unpack('>I', digest[offset:offset + 4])[0] & 0x7FFFFFFF
        return f'{value % 1_000_000:06d}'

    def test_authenticator_login_and_sign_out_other_devices(self):
        registered = self.register()
        original_headers = {'Authorization': f"Bearer {registered['access_token']}"}

        setup = self.client.post('/api/auth/2fa/setup', json={'password': 'StrongPass123'}, headers=original_headers)
        self.assertEqual(setup.status_code, 200, setup.json)
        enabled = self.client.post(
            '/api/auth/2fa/enable',
            json={'code': self.totp_code(setup.json['secret'])},
            headers=original_headers,
        )
        self.assertEqual(enabled.status_code, 200, enabled.json)

        challenge = self.client.post('/api/auth/login', json={
            'email': 'student@example.test',
            'password': 'StrongPass123',
        })
        self.assertTrue(challenge.json['mfa_required'])
        login = self.client.post('/api/auth/login/verify-2fa', json={
            'challenge_id': challenge.json['challenge_id'],
            'code': self.totp_code(setup.json['secret']),
        })
        self.assertEqual(login.status_code, 200, login.json)

        login_headers = {'Authorization': f"Bearer {login.json['access_token']}"}
        revoke = self.client.post(
            '/api/auth/sessions/revoke-others',
            json={'password': 'StrongPass123'},
            headers=login_headers,
        )
        self.assertEqual(revoke.status_code, 200, revoke.json)
        self.assertEqual(
            self.client.get('/api/auth/security', headers=original_headers).status_code,
            401,
        )
        current_headers = {'Authorization': f"Bearer {revoke.json['access_token']}"}
        security = self.client.get('/api/auth/security', headers=current_headers)
        self.assertEqual(security.status_code, 200, security.json)
        self.assertEqual(len(security.json['sessions']), 1)
        self.assertTrue(security.json['sessions'][0]['is_current'])

    def test_verified_recovery_email_enables_sign_in_alerts(self):
        registered = self.register()
        headers = {'Authorization': f"Bearer {registered['access_token']}"}
        with patch.object(auth_routes, 'send_security_email') as send_email:
            response = self.client.post('/api/auth/recovery-email', json={
                'email': 'recovery@example.test',
                'password': 'StrongPass123',
            }, headers=headers)
            self.assertEqual(response.status_code, 200, response.json)
            throttled = self.client.post('/api/auth/recovery-email', json={
                'email': 'another@example.test',
                'password': 'StrongPass123',
            }, headers=headers)
            self.assertEqual(throttled.status_code, 429, throttled.json)
            malformed = self.client.post('/api/auth/recovery-email/verify', json={
                'challenge_id': [],
                'code': '123456',
            }, headers=headers)
            self.assertEqual(malformed.status_code, 400, malformed.json)
            code = re.search(r'\b(\d{6})\b', send_email.call_args.args[2]).group(1)
            verified = self.client.post('/api/auth/recovery-email/verify', json={
                'challenge_id': response.json['challenge_id'],
                'code': code,
            }, headers=headers)
            self.assertEqual(verified.status_code, 200, verified.json)

        alerts = self.client.put('/api/auth/security/login-alerts', json={'enabled': True}, headers=headers)
        self.assertEqual(alerts.status_code, 200, alerts.json)
        with patch.object(auth_routes, 'send_security_email') as send_email:
            login = self.client.post('/api/auth/login', json={
                'email': 'student@example.test',
                'password': 'StrongPass123',
            })
        self.assertEqual(login.status_code, 200, login.json)
        self.assertEqual(send_email.call_count, 1)
        self.assertIn('recovery@example.test', send_email.call_args.args[0])

    def test_deactivation_blocks_existing_tokens_and_future_sign_in(self):
        registered = self.register()
        headers = {'Authorization': f"Bearer {registered['access_token']}"}
        response = self.client.post('/api/auth/deactivate', json={'password': 'StrongPass123'}, headers=headers)
        self.assertEqual(response.status_code, 200, response.json)
        self.assertEqual(self.client.get('/api/auth/security', headers=headers).status_code, 401)
        login = self.client.post('/api/auth/login', json={
            'email': 'student@example.test',
            'password': 'StrongPass123',
        })
        self.assertEqual(login.status_code, 403)

    def test_password_reset_revokes_existing_sessions(self):
        registered = self.register()
        user_id = registered['user']['id']
        with self.app.app_context():
            security = AccountSecurity.query.get(user_id)
            security.recovery_email = 'recovery@example.test'
            security.recovery_email_verified = True
            db.session.commit()

        with patch.object(auth_routes, 'send_security_email') as send_email:
            response = self.client.post('/api/auth/password-reset/request', json={
                'email': 'student@example.test',
            })
            self.assertEqual(response.status_code, 200, response.json)
            code = re.search(r'\b(\d{6})\b', send_email.call_args.args[2]).group(1)
            with patch.object(User, 'set_password', self.set_test_password):
                reset = self.client.post('/api/auth/password-reset/confirm', json={
                    'challenge_id': response.json['challenge_id'],
                    'code': code,
                    'new_password': 'NewStrongPass456',
                })
            self.assertEqual(reset.status_code, 200, reset.json)

        original_headers = {'Authorization': f"Bearer {registered['access_token']}"}
        self.assertEqual(self.client.get('/api/auth/security', headers=original_headers).status_code, 401)
        old_password_login = self.client.post('/api/auth/login', json={
            'email': 'student@example.test',
            'password': 'StrongPass123',
        })
        self.assertEqual(old_password_login.status_code, 401)
        new_password_login = self.client.post('/api/auth/login', json={
            'email': 'student@example.test',
            'password': 'NewStrongPass456',
        })
        self.assertEqual(new_password_login.status_code, 200, new_password_login.json)

    def test_password_change_keeps_current_session_and_revokes_others(self):
        registered = self.register()
        other_login = self.client.post('/api/auth/login', json={
            'email': 'student@example.test',
            'password': 'StrongPass123',
        })
        self.assertEqual(other_login.status_code, 200, other_login.json)
        current_headers = {'Authorization': f"Bearer {other_login.json['access_token']}"}

        with patch.object(User, 'set_password', self.set_test_password):
            changed = self.client.put('/api/auth/change-password', json={
                'current_password': 'StrongPass123',
                'new_password': 'UpdatedPass456',
            }, headers=current_headers)
        self.assertEqual(changed.status_code, 200, changed.json)
        self.assertEqual(
            self.client.get('/api/auth/security', headers={
                'Authorization': f"Bearer {registered['access_token']}",
            }).status_code,
            401,
        )
        current_headers = {'Authorization': f"Bearer {changed.json['access_token']}"}
        self.assertEqual(self.client.get('/api/auth/security', headers=current_headers).status_code, 200)

    def test_account_deletion_removes_owned_rooms_and_user_data(self):
        registered = self.register()
        user_id = registered['user']['id']
        with self.app.app_context():
            room = TeamRoom(name='Private room', owner_id=user_id)
            db.session.add(room)
            db.session.flush()
            db.session.add(Message(team_room_id=room.id, user_id=user_id, content='Private message'))
            db.session.commit()
            room_id = room.id

        headers = {'Authorization': f"Bearer {registered['access_token']}"}
        response = self.client.delete('/api/auth/account', json={
            'password': 'StrongPass123',
            'confirmation': 'DELETE',
        }, headers=headers)
        self.assertEqual(response.status_code, 200, response.json)
        with self.app.app_context():
            self.assertIsNone(User.query.filter_by(id=user_id).first())
            self.assertIsNone(TeamRoom.query.filter_by(id=room_id).first())
            self.assertEqual(Message.query.filter_by(team_room_id=room_id).count(), 0)
            self.assertIsNone(AccountSecurity.query.get(user_id))
            self.assertEqual(LoginSession.query.filter_by(user_id=user_id).count(), 0)


if __name__ == '__main__':
    unittest.main()
