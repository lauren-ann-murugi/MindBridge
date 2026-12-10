from datetime import datetime
import uuid

from app import db


class PaymentTransaction(db.Model):
    __tablename__ = 'payment_transactions'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    provider = db.Column(db.String(20), nullable=False)
    plan_id = db.Column(db.String(30), nullable=False)
    billing_type = db.Column(db.String(20), nullable=False)
    amount_minor = db.Column(db.Integer, nullable=False)
    currency = db.Column(db.String(3), nullable=False)
    status = db.Column(db.String(20), nullable=False, default='pending', index=True)
    provider_reference = db.Column(db.String(120), unique=True)
    subscription_reference = db.Column(db.String(120), index=True)
    checkout_url = db.Column(db.Text)
    phone_number = db.Column(db.String(20))
    entitlement_expires_at = db.Column(db.DateTime)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)
