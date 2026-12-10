import base64
import hashlib
import hmac
import json
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone

from flask import current_app, jsonify, request
from flask_jwt_extended import get_jwt_identity, jwt_required

from app import db
from app.models import PaymentTransaction, User
from . import payments_bp


PLANS = {
    'biweekly': {
        'name': '2 Weeks',
        'billing_type': 'recurring',
        'interval': 'week',
        'interval_count': 2,
        'duration_days': 14,
        'prices': {'USD': 615, 'KES': 80000},
    },
    'monthly': {
        'name': 'Monthly',
        'billing_type': 'recurring',
        'interval': 'month',
        'interval_count': 1,
        'duration_days': 30,
        'prices': {'USD': 1154, 'KES': 150000},
    },
    'yearly': {
        'name': 'Yearly',
        'billing_type': 'recurring',
        'interval': 'year',
        'interval_count': 1,
        'duration_days': 365,
        'prices': {'USD': 13462, 'KES': 1750000},
    },
}

PAYMENT_METHODS = {
    'stripe': {'currencies': {'USD'}},
    'paypal': {'currencies': {'USD'}},
    'mpesa': {'currencies': {'KES'}},
}


class PaymentProviderError(Exception):
    pass


def _provider_ready(provider, plan_id=None):
    if provider == 'stripe':
        return bool(current_app.config.get('STRIPE_SECRET_KEY'))
    if provider == 'paypal':
        configured = (
            current_app.config.get('PAYPAL_CLIENT_ID')
            and current_app.config.get('PAYPAL_CLIENT_SECRET')
        )
        plan_key = {
            'biweekly': 'PAYPAL_BIWEEKLY_PLAN_ID',
            'monthly': 'PAYPAL_MONTHLY_PLAN_ID',
            'yearly': 'PAYPAL_YEARLY_PLAN_ID',
        }.get(plan_id)
        return bool(configured and plan_key and current_app.config.get(plan_key))
    if provider == 'mpesa':
        return all(current_app.config.get(key) for key in (
            'MPESA_CONSUMER_KEY',
            'MPESA_CONSUMER_SECRET',
            'MPESA_SHORTCODE',
            'MPESA_PASSKEY',
            'MPESA_CALLBACK_URL',
        ))
    return False


def _api_request(url, method='GET', headers=None, data=None, json_body=None):
    body = None
    request_headers = dict(headers or {})
    if json_body is not None:
        body = json.dumps(json_body).encode()
        request_headers['Content-Type'] = 'application/json'
    elif data is not None:
        body = urllib.parse.urlencode(data).encode()
        request_headers['Content-Type'] = 'application/x-www-form-urlencoded'
    req = urllib.request.Request(url, data=body, headers=request_headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=20) as response:
            response_body = response.read().decode()
    except urllib.error.HTTPError as error:
        error.read()
        current_app.logger.error('Payment provider returned HTTP %s', error.code)
        raise PaymentProviderError('The payment provider could not complete the request.') from error
    except (urllib.error.URLError, TimeoutError) as error:
        current_app.logger.error('Payment provider request failed: %s', error)
        raise PaymentProviderError('Could not reach the payment provider. Please try again.') from error
    try:
        return json.loads(response_body) if response_body else {}
    except json.JSONDecodeError as error:
        raise PaymentProviderError('The payment provider returned an invalid response.') from error


def _stripe_request(path, data):
    secret = current_app.config['STRIPE_SECRET_KEY']
    authorization = base64.b64encode(f'{secret}:'.encode()).decode()
    return _api_request(
        f'https://api.stripe.com/v1/{path}',
        method='POST',
        headers={'Authorization': f'Basic {authorization}'},
        data=data,
    )


def _paypal_base_url():
    mode = current_app.config.get('PAYMENT_MODE', 'test')
    return 'https://api-m.paypal.com' if mode == 'live' else 'https://api-m.sandbox.paypal.com'


def _paypal_access_token():
    credentials = base64.b64encode(
        f"{current_app.config['PAYPAL_CLIENT_ID']}:{current_app.config['PAYPAL_CLIENT_SECRET']}".encode()
    ).decode()
    response = _api_request(
        f'{_paypal_base_url()}/v1/oauth2/token',
        method='POST',
        headers={'Authorization': f'Basic {credentials}'},
        data={'grant_type': 'client_credentials'},
    )
    token = response.get('access_token')
    if not token:
        raise PaymentProviderError('PayPal authorization failed.')
    return token


def _paypal_request(path, method='GET', body=None):
    token = _paypal_access_token()
    return _api_request(
        f'{_paypal_base_url()}{path}',
        method=method,
        headers={'Authorization': f'Bearer {token}'},
        json_body=body,
    )


def _mpesa_base_url():
    return (
        'https://api.safaricom.co.ke'
        if current_app.config.get('PAYMENT_MODE') == 'live'
        else 'https://sandbox.safaricom.co.ke'
    )


def _mpesa_access_token():
    credentials = base64.b64encode(
        f"{current_app.config['MPESA_CONSUMER_KEY']}:{current_app.config['MPESA_CONSUMER_SECRET']}".encode()
    ).decode()
    response = _api_request(
        f'{_mpesa_base_url()}/oauth/v1/generate?grant_type=client_credentials',
        headers={'Authorization': f'Basic {credentials}'},
    )
    token = response.get('access_token')
    if not token:
        raise PaymentProviderError('M-Pesa authorization failed.')
    return token


def _now_utc():
    return datetime.now(timezone.utc).replace(tzinfo=None)


def _extend_entitlement(payment, end=None):
    if payment.billing_type == 'one_time':
        payment.entitlement_expires_at = None
        payment.status = 'paid'
        return
    was_cancelled = payment.status == 'cancelled'
    if not was_cancelled:
        payment.status = 'active'
    if end:
        payment.entitlement_expires_at = end
        return
    previous_expiry = payment.entitlement_expires_at
    start = previous_expiry if previous_expiry and previous_expiry > _now_utc() else _now_utc()
    duration_days = PLANS.get(payment.plan_id, {}).get('duration_days')
    if duration_days is None:
        raise ValueError(f'No entitlement duration configured for plan {payment.plan_id!r}')
    payment.entitlement_expires_at = start + timedelta(days=duration_days)


def _serialize_payment(payment):
    return {
        'id': payment.id,
        'provider': payment.provider,
        'plan': payment.plan_id,
        'billingType': payment.billing_type,
        'amountMinor': payment.amount_minor,
        'currency': payment.currency,
        'status': payment.status,
        'createdAt': payment.created_at.replace(tzinfo=timezone.utc).isoformat(),
        'entitlementExpiresAt': (
            payment.entitlement_expires_at.replace(tzinfo=timezone.utc).isoformat()
            if payment.entitlement_expires_at else None
        ),
    }


@payments_bp.get('/catalog')
@jwt_required()
def catalog():
    plans = []
    for plan_id, plan in PLANS.items():
        plans.append({
            'id': plan_id,
            'name': plan['name'],
            'billingType': plan['billing_type'],
            'interval': plan['interval'],
            'prices': {
                currency: {
                    'minor': amount,
                    'display': f'{amount // 100}.{amount % 100:02d}',
                }
                for currency, amount in plan['prices'].items()
            },
        })
    return jsonify({
        'mode': current_app.config.get('PAYMENT_MODE', 'test'),
        'plans': plans,
        'providers': {
            provider: {
                'available': _provider_ready(provider),
                'currencies': sorted(config['currencies']),
                'name': {'stripe': 'Stripe', 'paypal': 'PayPal', 'mpesa': 'M-Pesa'}[provider],
            }
            for provider, config in PAYMENT_METHODS.items()
        },
        'paypalSubscriptionPlansConfigured': {
            plan_id: _provider_ready('paypal', plan_id)
            for plan_id in PLANS
        },
    }), 200


@payments_bp.post('/checkout')
@jwt_required()
def create_checkout():
    data = request.get_json(silent=True) or {}
    provider = data.get('provider')
    plan_id = data.get('plan')
    plan = PLANS.get(plan_id)
    if provider not in PAYMENT_METHODS or not plan:
        return jsonify({'error': 'Choose a supported payment method and plan.'}), 400
    if not _provider_ready(provider, plan_id):
        return jsonify({'error': f'{provider.title()} checkout is not configured yet.'}), 503

    currency = 'KES' if provider == 'mpesa' else 'USD'
    if currency not in PAYMENT_METHODS[provider]['currencies']:
        return jsonify({'error': 'That payment method does not support this currency.'}), 400
    phone = None
    if provider == 'mpesa':
        raw_phone = str(data.get('phone', '')).strip().replace(' ', '').replace('-', '')
        if raw_phone.startswith('+'):
            raw_phone = raw_phone[1:]
        if raw_phone.startswith('0'):
            raw_phone = f'254{raw_phone[1:]}'
        if not re.fullmatch(r'254[17]\d{8}', raw_phone):
            return jsonify({'error': 'Enter a valid Kenyan mobile number, such as 0712345678.'}), 400
        phone = raw_phone

    transaction = PaymentTransaction(
        user_id=get_jwt_identity(),
        provider=provider,
        plan_id=plan_id,
        billing_type=plan['billing_type'],
        amount_minor=plan['prices'][currency],
        currency=currency,
        phone_number=phone,
    )
    db.session.add(transaction)
    try:
        db.session.commit()
    except Exception:
        db.session.rollback()
        current_app.logger.exception('Could not create payment transaction')
        return jsonify({'error': 'Could not start checkout. Please try again.'}), 500

    try:
        if provider == 'stripe':
            response = _start_stripe_checkout(transaction, plan)
        elif provider == 'paypal':
            response = _start_paypal_checkout(transaction)
        else:
            response = _start_mpesa_checkout(transaction)
        db.session.commit()
        return jsonify({'payment': _serialize_payment(transaction), **response}), 201
    except PaymentProviderError as error:
        transaction.status = 'failed'
        db.session.commit()
        return jsonify({'error': str(error)}), 502


def _start_stripe_checkout(payment, plan):
    client_url = current_app.config['PAYMENT_CLIENT_URL']
    is_subscription = payment.billing_type == 'recurring'
    data = {
        'mode': 'subscription' if is_subscription else 'payment',
        'success_url': f'{client_url}/student/payments?checkout=success&payment_id={payment.id}&session_id={{CHECKOUT_SESSION_ID}}',
        'cancel_url': f'{client_url}/student/payments?checkout=cancelled&payment_id={payment.id}',
        'client_reference_id': payment.id,
        'customer_email': User.query.get(payment.user_id).email,
        'metadata[payment_id]': payment.id,
        'metadata[plan_id]': payment.plan_id,
        'metadata[user_id]': payment.user_id,
        'line_items[0][quantity]': '1',
        'line_items[0][price_data][currency]': payment.currency.lower(),
        'line_items[0][price_data][unit_amount]': str(payment.amount_minor),
        'line_items[0][price_data][product_data][name]': f'MindBridge Premium — {plan["name"]}',
    }
    if is_subscription:
        data[f'line_items[0][price_data][recurring][interval]'] = plan['interval']
        data['line_items[0][price_data][recurring][interval_count]'] = str(plan['interval_count'])
        data['subscription_data[metadata][payment_id]'] = payment.id
    response = _stripe_request('checkout/sessions', data)
    if not response.get('id') or not response.get('url'):
        raise PaymentProviderError('Stripe could not create a checkout session.')
    payment.provider_reference = response['id']
    payment.checkout_url = response['url']
    return {'checkoutUrl': response['url']}


def _start_paypal_checkout(payment):
    client_url = current_app.config['PAYMENT_CLIENT_URL']
    if payment.billing_type == 'recurring':
        plan_key = {
            'biweekly': 'PAYPAL_BIWEEKLY_PLAN_ID',
            'monthly': 'PAYPAL_MONTHLY_PLAN_ID',
            'yearly': 'PAYPAL_YEARLY_PLAN_ID',
        }[payment.plan_id]
        paypal_plan_id = current_app.config.get(plan_key)
        response = _paypal_request('/v1/billing/subscriptions', method='POST', body={
            'plan_id': paypal_plan_id,
            'custom_id': payment.id,
            'application_context': {
                'brand_name': 'MindBridge',
                'user_action': 'SUBSCRIBE_NOW',
                'return_url': f'{client_url}/student/payments?checkout=paypal&payment_id={payment.id}',
                'cancel_url': f'{client_url}/student/payments?checkout=cancelled&payment_id={payment.id}',
            },
        })
        payment.provider_reference = response.get('id')
        approval_url = next(
            (link.get('href') for link in response.get('links', []) if link.get('rel') == 'approve'),
            None,
        )
        if not payment.provider_reference or not approval_url:
            raise PaymentProviderError('PayPal could not create a subscription checkout.')
        payment.checkout_url = approval_url
        return {'checkoutUrl': approval_url}

    response = _paypal_request('/v2/checkout/orders', method='POST', body={
        'intent': 'CAPTURE',
        'purchase_units': [{
            'reference_id': payment.id,
            'custom_id': payment.id,
            'description': 'MindBridge Premium — Lifetime',
            'amount': {
                'currency_code': payment.currency,
                'value': f'{payment.amount_minor / 100:.2f}',
            },
        }],
        'application_context': {
            'brand_name': 'MindBridge',
            'user_action': 'PAY_NOW',
            'return_url': f'{client_url}/student/payments?checkout=paypal&payment_id={payment.id}',
            'cancel_url': f'{client_url}/student/payments?checkout=cancelled&payment_id={payment.id}',
        },
    })
    payment.provider_reference = response.get('id')
    approval_url = next(
        (link.get('href') for link in response.get('links', []) if link.get('rel') == 'approve'),
        None,
    )
    if not payment.provider_reference or not approval_url:
        raise PaymentProviderError('PayPal could not create an order checkout.')
    payment.checkout_url = approval_url
    return {'checkoutUrl': approval_url}


def _start_mpesa_checkout(payment):
    access_token = _mpesa_access_token()
    timestamp = datetime.now().strftime('%Y%m%d%H%M%S')
    shortcode = current_app.config['MPESA_SHORTCODE']
    password = base64.b64encode(
        f"{shortcode}{current_app.config['MPESA_PASSKEY']}{timestamp}".encode()
    ).decode()
    response = _api_request(
        f'{_mpesa_base_url()}/mpesa/stkpush/v1/processrequest',
        method='POST',
        headers={'Authorization': f'Bearer {access_token}'},
        json_body={
            'BusinessShortCode': shortcode,
            'Password': password,
            'Timestamp': timestamp,
            'TransactionType': 'CustomerPayBillOnline',
            'Amount': payment.amount_minor // 100,
            'PartyA': payment.phone_number,
            'PartyB': shortcode,
            'PhoneNumber': payment.phone_number,
            'CallBackURL': current_app.config['MPESA_CALLBACK_URL'],
            'AccountReference': f'MB-{payment.id[:8]}',
            'TransactionDesc': f'MindBridge {payment.plan_id} premium',
        },
    )
    checkout_id = response.get('CheckoutRequestID')
    if not checkout_id or response.get('ResponseCode') != '0':
        raise PaymentProviderError(response.get('CustomerMessage') or 'M-Pesa could not start the payment prompt.')
    payment.provider_reference = checkout_id
    return {'checkoutUrl': None, 'message': response.get('CustomerMessage') or 'Approve the payment prompt on your phone.'}


@payments_bp.post('/<string:payment_id>/paypal/capture')
@jwt_required()
def confirm_paypal_payment(payment_id):
    payment = PaymentTransaction.query.filter_by(
        id=payment_id,
        user_id=get_jwt_identity(),
        provider='paypal',
    ).first()
    if not payment:
        return jsonify({'error': 'Payment not found.'}), 404
    if payment.status in {'paid', 'active'}:
        return jsonify({'payment': _serialize_payment(payment)}), 200
    try:
        if payment.billing_type == 'recurring':
            response = _paypal_request(f'/v1/billing/subscriptions/{payment.provider_reference}')
            if response.get('custom_id') != payment.id or response.get('status') != 'ACTIVE':
                return jsonify({'error': 'PayPal has not confirmed an active subscription yet.'}), 409
            last_payment = response.get('billing_info', {}).get('last_payment', {}).get('amount', {})
            expected_amount = f'{payment.amount_minor / 100:.2f}'
            if last_payment.get('currency_code') != payment.currency or last_payment.get('value') != expected_amount:
                return jsonify({'error': 'PayPal has not confirmed the first subscription payment.'}), 409
            payment.provider_reference = response['id']
            next_billing = response.get('billing_info', {}).get('next_billing_time')
            if payment.status != 'cancelled':
                _extend_entitlement(payment, _parse_provider_time(next_billing) if next_billing else None)
        else:
            response = _paypal_request(
                f'/v2/checkout/orders/{payment.provider_reference}/capture',
                method='POST',
                body={},
            )
            purchase_units = response.get('purchase_units', [])
            purchase = purchase_units[0] if purchase_units else {}
            amount = purchase.get('payments', {}).get('captures', [{}])[0].get('amount', {})
            if (
                response.get('status') != 'COMPLETED'
                or purchase.get('custom_id') != payment.id
                or amount.get('currency_code') != payment.currency
                or amount.get('value') != f'{payment.amount_minor / 100:.2f}'
            ):
                return jsonify({'error': 'PayPal has not confirmed this payment.'}), 409
            _extend_entitlement(payment)
        db.session.commit()
    except PaymentProviderError as error:
        return jsonify({'error': str(error)}), 502
    return jsonify({'payment': _serialize_payment(payment)}), 200


@payments_bp.get('/<string:payment_id>')
@jwt_required()
def get_payment_status(payment_id):
    payment = PaymentTransaction.query.filter_by(
        id=payment_id,
        user_id=get_jwt_identity(),
    ).first()
    if not payment:
        return jsonify({'error': 'Payment not found.'}), 404
    return jsonify({'payment': _serialize_payment(payment)}), 200


@payments_bp.get('/history')
@jwt_required()
def payment_history():
    user_id = get_jwt_identity()
    payments = (
        PaymentTransaction.query
        .filter_by(user_id=user_id)
        .order_by(PaymentTransaction.created_at.desc())
        .limit(50)
        .all()
    )
    active = any(
        payment.status in {'paid', 'active', 'cancelled'}
        and (payment.entitlement_expires_at is None or payment.entitlement_expires_at > _now_utc())
        for payment in payments
    )
    return jsonify({
        'payments': [_serialize_payment(payment) for payment in payments],
        'premiumActive': active,
    }), 200


@payments_bp.post('/<string:payment_id>/cancel')
@jwt_required()
def cancel_subscription(payment_id):
    payment = PaymentTransaction.query.filter_by(
        id=payment_id,
        user_id=get_jwt_identity(),
    ).first()
    if not payment:
        return jsonify({'error': 'Payment not found.'}), 404
    if payment.billing_type != 'recurring' or payment.status != 'active':
        return jsonify({'error': 'This payment does not have an active recurring subscription.'}), 409
    try:
        if payment.provider == 'stripe':
            secret = current_app.config.get('STRIPE_SECRET_KEY')
            if not secret or not payment.subscription_reference:
                return jsonify({'error': 'Stripe subscription cancellation is not configured.'}), 503
            authorization = base64.b64encode(f'{secret}:'.encode()).decode()
            response = _api_request(
                f"https://api.stripe.com/v1/subscriptions/{urllib.parse.quote(payment.subscription_reference, safe='')}",
                method='POST',
                headers={'Authorization': f'Basic {authorization}'},
                data={'cancel_at_period_end': 'true'},
            )
            period_end = response.get('current_period_end')
            if period_end:
                payment.entitlement_expires_at = datetime.fromtimestamp(
                    period_end, timezone.utc
                ).replace(tzinfo=None)
        elif payment.provider == 'paypal':
            _paypal_request(
                f'/v1/billing/subscriptions/{urllib.parse.quote(payment.subscription_reference or "", safe="")}/cancel',
                method='POST',
                body={'reason': 'User requested cancellation'},
            )
        else:
            return jsonify({'error': 'This provider does not use automatic recurring payments.'}), 409
        payment.status = 'cancelled'
        db.session.commit()
    except PaymentProviderError as error:
        db.session.rollback()
        return jsonify({'error': str(error)}), 502
    return jsonify({'payment': _serialize_payment(payment)}), 200


def _parse_provider_time(value):
    if not value:
        return None
    try:
        return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(timezone.utc).replace(tzinfo=None)
    except (TypeError, ValueError):
        return None


def _verify_stripe_signature(payload, signature_header, secret):
    if not signature_header or not secret:
        return False
    parts = {}
    for item in signature_header.split(','):
        key, separator, value = item.partition('=')
        if separator:
            parts.setdefault(key, []).append(value)
    timestamps = parts.get('t', [])
    signatures = parts.get('v1', [])
    if not timestamps or not signatures:
        return False
    try:
        timestamp = int(timestamps[0])
    except ValueError:
        return False
    if abs(time.time() - timestamp) > 300:
        return False
    signed_payload = f'{timestamp}.'.encode() + payload
    expected = hmac.new(secret.encode(), signed_payload, hashlib.sha256).hexdigest()
    return any(hmac.compare_digest(expected, signature) for signature in signatures)


@payments_bp.post('/webhooks/stripe')
def stripe_webhook():
    payload = request.get_data()
    if not _verify_stripe_signature(
        payload,
        request.headers.get('Stripe-Signature'),
        current_app.config.get('STRIPE_WEBHOOK_SECRET'),
    ):
        return jsonify({'error': 'Invalid webhook signature.'}), 400
    try:
        event = json.loads(payload)
    except json.JSONDecodeError:
        return jsonify({'error': 'Invalid webhook payload.'}), 400

    event_type = event.get('type')
    data = event.get('data', {}).get('object', {})
    if event_type in {'checkout.session.completed', 'checkout.session.async_payment_succeeded'}:
        payment_id = data.get('metadata', {}).get('payment_id')
        payment = PaymentTransaction.query.filter_by(id=payment_id, provider='stripe').first()
        if not payment or data.get('client_reference_id') != payment.id:
            return jsonify({'error': 'Payment reference not found.'}), 400
        if payment.provider_reference and payment.provider_reference != data.get('id'):
            return jsonify({'error': 'Checkout session does not match.'}), 400
        if (
            data.get('payment_status') != 'paid'
            or data.get('currency', '').upper() != payment.currency
            or data.get('amount_total') != payment.amount_minor
        ):
            return jsonify({'received': True}), 200
        payment.provider_reference = data.get('id')
        payment.subscription_reference = data.get('subscription')
        _extend_entitlement(payment)
        db.session.commit()
    elif event_type == 'invoice.paid':
        subscription_id = (
            data.get('subscription')
            or data.get('parent', {}).get('subscription_details', {}).get('subscription')
        )
        payment = PaymentTransaction.query.filter_by(
            provider='stripe',
            subscription_reference=subscription_id,
        ).first()
        if payment and payment.billing_type == 'recurring':
            period_end = data.get('lines', {}).get('data', [{}])[0].get('period', {}).get('end')
            end = datetime.fromtimestamp(period_end, timezone.utc).replace(tzinfo=None) if period_end else None
            _extend_entitlement(payment, end)
            db.session.commit()
    elif event_type == 'customer.subscription.deleted':
        payment = PaymentTransaction.query.filter_by(
            provider='stripe',
            subscription_reference=data.get('id'),
        ).first()
        if payment:
            payment.status = 'cancelled'
            db.session.commit()
    return jsonify({'received': True}), 200


def _mpesa_callback_result(payload):
    callback = payload.get('Body', {}).get('stkCallback', {})
    checkout_id = callback.get('CheckoutRequestID')
    payment = PaymentTransaction.query.filter_by(
        provider='mpesa',
        provider_reference=checkout_id,
    ).first()
    if not payment:
        current_app.logger.warning('Received M-Pesa callback for unknown checkout %s', checkout_id)
        return
    if payment.status in {'paid', 'active'}:
        return

    timestamp = datetime.now().strftime('%Y%m%d%H%M%S')
    shortcode = current_app.config['MPESA_SHORTCODE']
    password = base64.b64encode(
        f"{shortcode}{current_app.config['MPESA_PASSKEY']}{timestamp}".encode()
    ).decode()
    query = _api_request(
        f'{_mpesa_base_url()}/mpesa/stkpushquery/v1/query',
        method='POST',
        headers={'Authorization': f'Bearer {_mpesa_access_token()}'},
        json_body={
            'BusinessShortCode': shortcode,
            'Password': password,
            'Timestamp': timestamp,
            'CheckoutRequestID': checkout_id,
        },
    )
    if query.get('ResponseCode') != '0':
        current_app.logger.warning('M-Pesa could not verify checkout %s', checkout_id)
        return
    if str(query.get('ResultCode')) != '0':
        payment.status = 'failed'
        db.session.commit()
        return

    metadata = {
        item.get('Name'): item.get('Value')
        for item in callback.get('CallbackMetadata', {}).get('Item', [])
    }
    try:
        callback_amount = int(float(metadata.get('Amount')))
    except (TypeError, ValueError):
        current_app.logger.warning('M-Pesa callback did not include a valid amount')
        return
    if callback_amount != payment.amount_minor // 100:
        current_app.logger.warning('M-Pesa callback amount did not match payment %s', payment.id)
        return
    _extend_entitlement(payment)
    db.session.commit()


@payments_bp.post('/webhooks/mpesa')
def mpesa_webhook():
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict):
        return jsonify({'ResultCode': 1, 'ResultDesc': 'Invalid callback payload'}), 400
    try:
        _mpesa_callback_result(payload)
    except PaymentProviderError:
        current_app.logger.exception('Could not verify M-Pesa callback')
        return jsonify({'ResultCode': 1, 'ResultDesc': 'Could not verify payment'}), 503
    return jsonify({'ResultCode': 0, 'ResultDesc': 'Accepted'}), 200


@payments_bp.post('/webhooks/paypal')
def paypal_webhook():
    webhook_id = current_app.config.get('PAYPAL_WEBHOOK_ID')
    if not webhook_id:
        return jsonify({'error': 'PayPal webhook is not configured.'}), 503
    try:
        verification = _paypal_request(
            '/v1/notifications/verify-webhook-signature',
            method='POST',
            body={
                'auth_algo': request.headers.get('PAYPAL-AUTH-ALGO'),
                'cert_url': request.headers.get('PAYPAL-CERT-URL'),
                'transmission_id': request.headers.get('PAYPAL-TRANSMISSION-ID'),
                'transmission_sig': request.headers.get('PAYPAL-TRANSMISSION-SIG'),
                'transmission_time': request.headers.get('PAYPAL-TRANSMISSION-TIME'),
                'webhook_id': webhook_id,
                'webhook_event': request.get_json(silent=True),
            },
        )
    except PaymentProviderError as error:
        return jsonify({'error': str(error)}), 502
    if verification.get('verification_status') != 'SUCCESS':
        return jsonify({'error': 'Invalid webhook signature.'}), 400

    event = request.get_json(silent=True) or {}
    event_type = event.get('event_type')
    resource = event.get('resource') or {}
    subscription_id = (
        resource.get('id')
        if event_type == 'BILLING.SUBSCRIPTION.ACTIVATED'
        else resource.get('billing_agreement_id') or resource.get('subscription_id')
    )
    payment = PaymentTransaction.query.filter_by(
        provider='paypal',
        subscription_reference=subscription_id,
    ).first() if subscription_id else None
    if event_type == 'BILLING.SUBSCRIPTION.ACTIVATED':
        if not payment:
            payment = PaymentTransaction.query.filter_by(
                provider='paypal',
                id=resource.get('custom_id'),
            ).first()
        if payment and resource.get('status') == 'ACTIVE':
            payment.subscription_reference = resource.get('id')
            amount = resource.get('billing_info', {}).get('last_payment', {}).get('amount', {})
            expected_amount = f'{payment.amount_minor / 100:.2f}'
            if amount.get('currency_code') == payment.currency and amount.get('value') == expected_amount:
                next_billing = resource.get('billing_info', {}).get('next_billing_time')
                if payment.status != 'cancelled':
                    _extend_entitlement(payment, _parse_provider_time(next_billing) if next_billing else None)
                db.session.commit()
    elif event_type == 'PAYMENT.SALE.COMPLETED' and payment and payment.billing_type == 'recurring':
        amount = resource.get('amount') or {}
        expected_amount = f'{payment.amount_minor / 100:.2f}'
        if amount.get('currency') == payment.currency and amount.get('total') == expected_amount:
            sale_time = _parse_provider_time(resource.get('create_time'))
            duration_days = PLANS.get(payment.plan_id, {}).get('duration_days')
            expiry = sale_time + timedelta(days=duration_days) if sale_time and duration_days else None
            _extend_entitlement(payment, expiry)
            db.session.commit()
    elif event_type == 'BILLING.SUBSCRIPTION.CANCELLED' and payment:
        payment.status = 'cancelled'
        db.session.commit()
    elif event_type in {'PAYMENT.SALE.REFUNDED', 'PAYMENT.SALE.REVERSED'} and payment:
        payment.status = 'refunded'
        payment.entitlement_expires_at = _now_utc()
        db.session.commit()
    return jsonify({'received': True}), 200
