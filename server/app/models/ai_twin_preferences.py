from datetime import datetime

from app import db


AI_TWIN_DEFAULTS = {
    'aiTwinName': 'MindBridge Twin',
    'aiPersonality': 'patient',
    'aiResponseDetail': 'balanced',
    'aiTeachingStyle': 'step-by-step',
    'aiDifficulty': 'adaptive',
    'aiAssistanceLevel': 'balanced',
    'aiPreferredSubjects': '',
    'aiWeakTopics': '',
    'aiQuizPreference': 'mixed',
    'aiReminderFrequency': 'daily',
    'aiLanguage': 'English',
    'aiPersonalization': True,
    'aiProgressTracking': True,
    'autoSaveNotes': True,
}


class AITwinPreferences(db.Model):
    __tablename__ = 'ai_twin_preferences'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    ai_twin_name = db.Column(db.String(80), nullable=False, default='MindBridge Twin')
    personality = db.Column(db.String(20), nullable=False, default='patient')
    response_detail = db.Column(db.String(20), nullable=False, default='balanced')
    teaching_style = db.Column(db.String(20), nullable=False, default='step-by-step')
    difficulty = db.Column(db.String(20), nullable=False, default='adaptive')
    assistance_level = db.Column(db.String(20), nullable=False, default='balanced')
    preferred_subjects = db.Column(db.String(500), nullable=False, default='')
    weak_topics = db.Column(db.String(500), nullable=False, default='')
    quiz_preference = db.Column(db.String(20), nullable=False, default='mixed')
    reminder_frequency = db.Column(db.String(20), nullable=False, default='daily')
    language = db.Column(db.String(20), nullable=False, default='English')
    personalization = db.Column(db.Boolean, nullable=False, default=True)
    progress_tracking = db.Column(db.Boolean, nullable=False, default=True)
    auto_save_notes = db.Column(db.Boolean, nullable=False, default=True)
    updated_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            'aiTwinName': self.ai_twin_name,
            'aiPersonality': self.personality,
            'aiResponseDetail': self.response_detail,
            'aiTeachingStyle': self.teaching_style,
            'aiDifficulty': self.difficulty,
            'aiAssistanceLevel': self.assistance_level,
            'aiPreferredSubjects': self.preferred_subjects,
            'aiWeakTopics': self.weak_topics,
            'aiQuizPreference': self.quiz_preference,
            'aiReminderFrequency': self.reminder_frequency,
            'aiLanguage': self.language,
            'aiPersonalization': self.personalization,
            'aiProgressTracking': self.progress_tracking,
            'autoSaveNotes': self.auto_save_notes,
        }
