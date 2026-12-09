import unittest
from unittest.mock import patch

from werkzeug.security import generate_password_hash

from app import create_app, db
from app.models import User


class StudentSocialTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = create_app('testing')

    def setUp(self):
        with self.app.app_context():
            db.drop_all()
            db.create_all()
        self.client = self.app.test_client()
        self.first = self._register('first@example.test', 'First Student')
        self.second = self._register('second@example.test', 'Second Student')
        with self.app.app_context():
            first = User.query.get(self.first['user']['id'])
            second = User.query.get(self.second['user']['id'])
            first.institution = 'Example University'
            second.institution = 'Example University'
            db.session.commit()

    @staticmethod
    def set_test_password(user, password):
        user.password_hash = generate_password_hash(password, method='pbkdf2:sha256:1000')

    def _register(self, email, full_name):
        with patch.object(User, 'set_password', self.set_test_password):
            response = self.client.post('/api/auth/register', json={
                'email': email,
                'password': 'StrongPass123',
                'full_name': full_name,
            })
        self.assertEqual(response.status_code, 201, response.json)
        return {
            **response.json,
            'headers': {'Authorization': f"Bearer {response.json['access_token']}"},
        }

    def test_connection_preferences_persist_and_validate(self):
        updated = self.client.put('/api/student/settings', json={
            'findClassmates': False,
            'allowConnections': False,
            'onlineStatus': False,
            'teamRoomInvitations': False,
            'profileVisibility': 'private',
            'directMessages': 'nobody',
        }, headers=self.first['headers'])
        self.assertEqual(updated.status_code, 200, updated.json)

        settings = self.client.get('/api/student/settings', headers=self.first['headers'])
        self.assertEqual(settings.status_code, 200, settings.json)
        self.assertFalse(settings.json['findClassmates'])
        self.assertFalse(settings.json['allowConnections'])
        self.assertFalse(settings.json['onlineStatus'])
        self.assertFalse(settings.json['teamRoomInvitations'])
        self.assertEqual(settings.json['profileVisibility'], 'private')
        self.assertEqual(settings.json['directMessages'], 'nobody')

        invalid = self.client.put('/api/student/settings', json={
            'profileVisibility': 'public-to-all',
        }, headers=self.first['headers'])
        self.assertEqual(invalid.status_code, 400)

    def test_search_respects_discoverability_preferences(self):
        headers = self.second['headers']
        private_profile = self.client.put('/api/student/settings', json={
            'profileVisibility': 'private',
        }, headers=headers)
        self.assertEqual(private_profile.status_code, 200, private_profile.json)
        hidden = self.client.get('/api/student/users?q=Second', headers=self.first['headers'])
        self.assertEqual(hidden.status_code, 200)
        self.assertEqual(hidden.json['users'], [])

        everyone = self.client.put('/api/student/settings', json={
            'profileVisibility': 'everyone',
            'findClassmates': True,
        }, headers=headers)
        self.assertEqual(everyone.status_code, 200, everyone.json)
        visible = self.client.get('/api/student/users?q=Second', headers=self.first['headers'])
        self.assertEqual(visible.status_code, 200, visible.json)
        self.assertEqual(visible.json['users'][0]['id'], self.second['user']['id'])

        unavailable = self.client.put('/api/student/settings', json={
            'findClassmates': False,
        }, headers=headers)
        self.assertEqual(unavailable.status_code, 200, unavailable.json)
        hidden_again = self.client.get('/api/student/users?q=Second', headers=self.first['headers'])
        self.assertEqual(hidden_again.json['users'], [])

    def test_connection_requests_favorites_and_blocks_are_persisted(self):
        target_id = self.second['user']['id']
        request = self.client.post('/api/student/social', json={
            'actionType': 'request_connection',
            'targetUserId': target_id,
        }, headers=self.first['headers'])
        self.assertEqual(request.status_code, 200, request.json)
        self.assertEqual(request.json['social']['outgoingRequests'][0]['id'], target_id)

        incoming = self.client.get('/api/student/social', headers=self.second['headers'])
        self.assertEqual(incoming.json['incomingRequests'][0]['id'], self.first['user']['id'])
        accepted = self.client.post('/api/student/social', json={
            'actionType': 'accept_request',
            'targetUserId': self.first['user']['id'],
        }, headers=self.second['headers'])
        self.assertEqual(accepted.status_code, 200, accepted.json)
        self.assertEqual(accepted.json['social']['followers'][0]['id'], self.first['user']['id'])

        following = self.client.get('/api/student/social', headers=self.first['headers'])
        self.assertEqual(following.json['following'][0]['id'], target_id)

        favorite = self.client.post('/api/student/social', json={
            'actionType': 'add_favorite',
            'targetUserId': target_id,
        }, headers=self.first['headers'])
        self.assertEqual(favorite.status_code, 200, favorite.json)
        self.assertEqual(favorite.json['social']['favorites'][0]['id'], target_id)

        blocked = self.client.post('/api/student/social', json={
            'actionType': 'block',
            'targetUserId': target_id,
        }, headers=self.first['headers'])
        self.assertEqual(blocked.status_code, 200, blocked.json)
        self.assertEqual(blocked.json['social']['blocked'][0]['id'], target_id)
        self.assertEqual(blocked.json['social']['following'], [])
        self.assertEqual(blocked.json['social']['favorites'], [])

        hidden_by_block = self.client.get('/api/student/users?q=Second', headers=self.first['headers'])
        self.assertEqual(hidden_by_block.json['users'], [])

    def test_connection_request_setting_is_enforced(self):
        closed = self.client.put('/api/student/settings', json={
            'allowConnections': False,
        }, headers=self.second['headers'])
        self.assertEqual(closed.status_code, 200, closed.json)
        response = self.client.post('/api/student/social', json={
            'actionType': 'request_connection',
            'targetUserId': self.second['user']['id'],
        }, headers=self.first['headers'])
        self.assertEqual(response.status_code, 403, response.json)

    def test_pins_are_loaded_from_persisted_accounts_and_respect_visibility(self):
        pin = self.client.post('/api/student/pins', json={
            'user_id': self.second['user']['id'],
        }, headers=self.first['headers'])
        self.assertEqual(pin.status_code, 200, pin.json)
        pins = self.client.get('/api/student/pins', headers=self.first['headers'])
        self.assertEqual(pins.status_code, 200, pins.json)
        self.assertEqual(pins.json['pins'][0]['id'], self.second['user']['id'])

        hidden = self.client.put('/api/student/settings', json={
            'profileVisibility': 'private',
        }, headers=self.second['headers'])
        self.assertEqual(hidden.status_code, 200, hidden.json)
        rejected_pin = self.client.post('/api/student/pins', json={
            'user_id': self.second['user']['id'],
        }, headers=self.first['headers'])
        self.assertEqual(rejected_pin.status_code, 403, rejected_pin.json)


if __name__ == '__main__':
    unittest.main()
