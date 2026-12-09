from datetime import datetime
import uuid

from app import db


class SessionHistory(db.Model):
    __tablename__ = 'session_history'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    room_id = db.Column(db.String(255), nullable=False)
    room_name = db.Column(db.String(255), nullable=False)
    event_type = db.Column(db.String(16), nullable=False)
    call_type = db.Column(db.String(16))
    started_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    ended_at = db.Column(db.DateTime)
