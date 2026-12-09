import uuid
from datetime import datetime

from app import db


class AccountSecurity(db.Model):
    __tablename__ = 'account_security'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    totp_secret = db.Column(db.String(64))
    pending_totp_secret = db.Column(db.String(64))
    recovery_email = db.Column(db.String(255))
    recovery_email_verified = db.Column(db.Boolean, nullable=False, default=False)
    login_alerts_enabled = db.Column(db.Boolean, nullable=False, default=False)
    auth_epoch = db.Column(db.Integer, nullable=False, default=0)


class LoginSession(db.Model):
    __tablename__ = 'login_sessions'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    user_agent = db.Column(db.String(512), nullable=False, default='')
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    last_seen_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    revoked_at = db.Column(db.DateTime)


class EmailVerification(db.Model):
    __tablename__ = 'email_verifications'

    id = db.Column(db.String(64), primary_key=True)
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    email = db.Column(db.String(255), nullable=False)
    code_hash = db.Column(db.String(64), nullable=False)
    expires_at = db.Column(db.DateTime, nullable=False)
    attempts = db.Column(db.Integer, nullable=False, default=0)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)


class LoginChallenge(db.Model):
    __tablename__ = 'login_challenges'

    id = db.Column(db.String(64), primary_key=True)
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    expires_at = db.Column(db.DateTime, nullable=False)
    attempts = db.Column(db.Integer, nullable=False, default=0)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)


class PasswordResetChallenge(db.Model):
    __tablename__ = 'password_reset_challenges'

    id = db.Column(db.String(64), primary_key=True)
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    code_hash = db.Column(db.String(64), nullable=False)
    expires_at = db.Column(db.DateTime, nullable=False)
    attempts = db.Column(db.Integer, nullable=False, default=0)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
