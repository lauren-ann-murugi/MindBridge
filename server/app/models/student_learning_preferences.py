from datetime import datetime

from app import db


class StudentLearningPreferences(db.Model):
    __tablename__ = 'student_learning_preferences'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    preferred_courses = db.Column(db.String(1000), nullable=False, default='')
    learning_goals = db.Column(db.Text, nullable=False, default='')
    daily_study_target = db.Column(db.Integer, nullable=False, default=30)
    study_reminder_schedule = db.Column(db.String(8), nullable=False, default='18:00')
    study_reminders_enabled = db.Column(db.Boolean, nullable=False, default=True)
    notification_sound = db.Column(db.Boolean, nullable=False, default=True)
    notification_preferences = db.Column(db.Text, nullable=False, default='{}')
    updated_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)
