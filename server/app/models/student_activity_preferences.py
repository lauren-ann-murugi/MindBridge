from datetime import datetime

from app import db


class StudentActivityPreferences(db.Model):
    __tablename__ = 'student_activity_preferences'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    progress_visibility = db.Column(db.String(16), nullable=False, default='private')
    updated_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)
