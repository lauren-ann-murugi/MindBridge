from datetime import datetime

from app import db


class DailyStudyActivity(db.Model):
    __tablename__ = 'daily_study_activity'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    study_date = db.Column(db.Date, primary_key=True)
    seconds_studied = db.Column(db.Integer, nullable=False, default=0)
    last_heartbeat_at = db.Column(db.DateTime)
    updated_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)
