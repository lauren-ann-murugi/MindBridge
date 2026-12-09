from datetime import datetime

from app import db


class UserPin(db.Model):
    __tablename__ = 'user_pins'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    pinned_user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
