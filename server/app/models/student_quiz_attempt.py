from datetime import datetime
import uuid

from app import db


class StudentQuizAttempt(db.Model):
    __tablename__ = 'student_quiz_attempts'
    __table_args__ = (
        db.UniqueConstraint('user_id', 'client_attempt_id', name='uq_student_quiz_attempt_client_id'),
    )

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    quiz_id = db.Column(db.String(36), db.ForeignKey('quizzes.id'), nullable=False, index=True)
    client_attempt_id = db.Column(db.String(64), nullable=False)
    question_count = db.Column(db.Integer, nullable=False)
    correct_answers = db.Column(db.Integer, nullable=False)
    score_percent = db.Column(db.Float, nullable=False)
    completed_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
