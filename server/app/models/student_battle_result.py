from datetime import datetime
import uuid

from app import db


class StudentBattleResult(db.Model):
    __tablename__ = 'student_battle_results'
    __table_args__ = (
        db.UniqueConstraint('user_id', 'client_result_id', name='uq_student_battle_result_client_id'),
    )

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    client_result_id = db.Column(db.String(64), nullable=False)
    battle_name = db.Column(db.String(255), nullable=False)
    course = db.Column(db.String(255), nullable=False, default='')
    questions_answered = db.Column(db.Integer, nullable=False)
    correct_answers = db.Column(db.Integer, nullable=False)
    xp_earned = db.Column(db.Integer, nullable=False)
    duration_seconds = db.Column(db.Integer, nullable=False, default=0)
    outcome = db.Column(db.String(8), nullable=False)
    completed_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
