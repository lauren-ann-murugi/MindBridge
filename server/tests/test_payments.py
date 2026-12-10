import hashlib
import hmac
import json
import time
import unittest
from datetime import datetime
from unittest.mock import patch

from werkzeug.security import generate_password_hash

from app import create_app, db
from app.models import PaymentTransaction, User


class PaymentFlowTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = create_app('testing')

    def setUp(self):
        with self.app.app_context():
            db.drop_all()
            db.create_all()
            self.app.config.update({
                'STRIPE_SECRET_KEY': None,
                'STRIPE_WEBHOOK_SECRET': 'stripe-test-secret',
                'PAYPAL_CLIENT_ID': None,
                'PAYPAL_CLIENT_SECRET': None,
                'PAYPAL_BIWEEKLY_PLAN_ID': None,
                'PAYPAL_MONTHLY_PLAN_ID': None,
                'PAYPAL_YEARLY_PLAN_ID': None,
                'PAYMENT_MODE': 'test',
            })
        self.client = self.app.test_client()
        self.user = self._register()

    @staticmethod
    def set_test_password(user, password):
        user.password_hash = generate_password_hash(password, method='pbkdf2:sha256:1000')

    def _register(self):
        with patch.object(User, 'set_password', self.set_test_password):
            response = self.client.post('/api/auth/register', json={
                'email': 'payer@example.test',
                'password': 'StrongPass123',
                'full_name': 'Test Payer',
            })
        self.assertEqual(response.status_code, 201, response.json)
        return {
            **response.json,
            'headers': {'Authorization': f"Bearer {response.json['access_token']}"},
        }

    def test_catalog_requires_auth_and_returns_configured_catalog(self):
        unauthorized = self.client.get('/api/payments/catalog')
        self.assertEqual(unauthorized.status_code, 401)

        catalog = self.client.get('/api/payments/catalog', headers=self.user['headers'])
        self.assertEqual(catalog.status_code, 200, catalog.json)
        self.assertEqual(
            catalog.json['plans'][0]['prices']['USD']['minor'],
            615,
        )
        self.assertEqual(catalog.json['plans'][0]['id'], 'biweekly')
        self.assertEqual(catalog.json['plans'][0]['prices']['KES']['minor'], 80000)
        self.assertEqual(catalog.json['plans'][1]['prices']['USD']['minor'], 1154)
        self.assertEqual(catalog.json['plans'][2]['prices']['USD']['minor'], 13462)
        self.assertEqual(len(catalog.json['plans']), 3)
        self.assertFalse(catalog.json['providers']['stripe']['available'])

    def test_checkout_rejects_unknown_plan_and_unconfigured_provider(self):
        invalid_plan = self.client.post(
            '/api/payments/checkout',
            json={'provider': 'stripe', 'plan': 'unlisted'},
            headers=self.user['headers'],
        )
        self.assertEqual(invalid_plan.status_code, 400)

        unavailable = self.client.post(
            '/api/payments/checkout',
            json={'provider': 'stripe', 'plan': 'monthly'},
            headers=self.user['headers'],
        )
        self.assertEqual(unavailable.status_code, 503)

    def test_checkout_creates_pending_transaction_using_server_price(self):
        self.app.config['STRIPE_SECRET_KEY'] = 'sk_test_for_unit_test'

        def fake_checkout(payment, _plan):
            payment.provider_reference = 'cs_test_reference'
            payment.checkout_url = 'https://checkout.stripe.test/session'
            return {'checkoutUrl': payment.checkout_url}

        with patch('app.routes.payments._start_stripe_checkout', side_effect=fake_checkout):
            response = self.client.post(
                '/api/payments/checkout',
                json={'provider': 'stripe', 'plan': 'monthly', 'amount': 1},
                headers=self.user['headers'],
            )
        self.assertEqual(response.status_code, 201, response.json)
        self.assertEqual(response.json['payment']['amountMinor'], 1154)
        self.assertEqual(response.json['payment']['status'], 'pending')
        with self.app.app_context():
            payment = PaymentTransaction.query.filter_by(provider_reference='cs_test_reference').one()
            self.assertEqual(payment.user_id, self.user['user']['id'])

    def test_biweekly_plan_grants_fourteen_days_of_access(self):
        with self.app.app_context():
            from app.routes.payments import _extend_entitlement

            payment = PaymentTransaction(
                user_id=self.user['user']['id'],
                provider='stripe',
                plan_id='biweekly',
                billing_type='recurring',
                amount_minor=615,
                currency='USD',
            )
            start = datetime(2026, 1, 1)
            with patch('app.routes.payments._now_utc', return_value=start):
                _extend_entitlement(payment)
            self.assertEqual(payment.entitlement_expires_at, datetime(2026, 1, 15))

    def test_stripe_webhook_signature_and_payment_confirmation(self):
        with self.app.app_context():
            payment = PaymentTransaction(
                user_id=self.user['user']['id'],
                provider='stripe',
                plan_id='lifetime',
                billing_type='one_time',
                amount_minor=19900,
                currency='USD',
                provider_reference='cs_test_confirm',
            )
            db.session.add(payment)
            db.session.commit()
            payment_id = payment.id

        event = {
            'id': 'evt_test_confirm',
            'type': 'checkout.session.completed',
            'data': {'object': {
                'id': 'cs_test_confirm',
                'client_reference_id': payment_id,
                'metadata': {'payment_id': payment_id},
                'payment_status': 'paid',
                'currency': 'usd',
                'amount_total': 19900,
            }},
        }
        payload = json.dumps(event).encode()
        timestamp = str(int(time.time()))
        digest = hmac.new(
            b'stripe-test-secret',
            f'{timestamp}.'.encode() + payload,
            hashlib.sha256,
        ).hexdigest()

        invalid = self.client.post(
            '/api/payments/webhooks/stripe',
            data=payload,
            headers={'Stripe-Signature': f't={timestamp},v1=invalid'},
            content_type='application/json',
        )
        self.assertEqual(invalid.status_code, 400)

        verified = self.client.post(
            '/api/payments/webhooks/stripe',
            data=payload,
            headers={'Stripe-Signature': f't={timestamp},v1={digest}'},
            content_type='application/json',
        )
        self.assertEqual(verified.status_code, 200, verified.json)
        status = self.client.get(
            f'/api/payments/{payment_id}',
            headers=self.user['headers'],
        )
        self.assertEqual(status.json['payment']['status'], 'paid')
