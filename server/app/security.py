import base64
import hashlib
import hmac
import secrets
import smtplib
import struct
import time
from datetime import datetime
from email.message import EmailMessage

from flask import current_app
from flask_jwt_extended import create_access_token, create_refresh_token

from app import db
from app.models import AccountSecurity, LoginSession


def smtp_is_configured():
    return all(current_app.config.get(key) for key in (
        'SMTP_HOST',
        'SMTP_FROM_EMAIL',
    ))


def send_security_email(recipient, subject, body):
    if not smtp_is_configured():
        raise RuntimeError('Email delivery is not configured on this server.')

    message = EmailMessage()
    message['Subject'] = subject
    message['From'] = current_app.config['SMTP_FROM_EMAIL']
    message['To'] = recipient
    message.set_content(body)

    host = current_app.config['SMTP_HOST']
    port = current_app.config['SMTP_PORT']
    timeout = 10
    if current_app.config.get('SMTP_USE_SSL'):
        with smtplib.SMTP_SSL(host, port, timeout=timeout) as client:
            _send_smtp_message(client, message)
    else:
        with smtplib.SMTP(host, port, timeout=timeout) as client:
            client.starttls()
            _send_smtp_message(client, message)


def _send_smtp_message(client, message):
    username = current_app.config.get('SMTP_USERNAME')
    password = current_app.config.get('SMTP_PASSWORD')
    if username:
        client.login(username, password or '')
    client.send_message(message)


def generate_totp_secret():
    return base64.b32encode(secrets.token_bytes(20)).decode('ascii').rstrip('=')


def verify_totp(secret, code, now=None):
    if not isinstance(code, str) or len(code) != 6 or not code.isdigit():
        return False

    try:
        key = base64.b32decode(secret + '=' * (-len(secret) % 8), casefold=True)
    except (ValueError, TypeError):
        return False

    current_counter = int((time.time() if now is None else now) // 30)
    for counter in range(current_counter - 1, current_counter + 2):
        digest = hmac.new(key, struct.pack('>Q', counter), hashlib.sha1).digest()
        offset = digest[-1] & 0x0F
        value = struct.unpack('>I', digest[offset:offset + 4])[0] & 0x7FFFFFFF
        expected = f'{value % 1_000_000:06d}'
        if hmac.compare_digest(expected, code):
            return True
    return False


def account_security_for(user_id):
    security = AccountSecurity.query.get(user_id)
    if security is None:
        security = AccountSecurity(user_id=user_id)
        db.session.add(security)
        db.session.flush()
    return security


def create_login_session(user, security, user_agent):
    session = LoginSession(
        user_id=user.id,
        user_agent=(user_agent or '')[:512],
    )
    db.session.add(session)
    db.session.flush()
    return session


def issue_session_tokens(user, security, login_session):
    claims = {
        'session_id': login_session.id,
        'security_epoch': security.auth_epoch or 0,
    }
    return {
        'access_token': create_access_token(identity=str(user.id), additional_claims=claims),
        'refresh_token': create_refresh_token(identity=str(user.id), additional_claims=claims),
    }


def mask_email(email):
    if not email or '@' not in email:
        return None
    local, domain = email.rsplit('@', 1)
    visible = local[:1]
    return f'{visible}{"*" * max(len(local) - 1, 2)}@{domain}'


def iso_utc(value):
    if value is None:
        return None
    return value.replace(tzinfo=None).isoformat() + 'Z'
