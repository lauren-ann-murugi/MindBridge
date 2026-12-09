from datetime import datetime

from app import db


class StudentSocialRelation(db.Model):
    __tablename__ = 'student_social_relations'
    __table_args__ = (
        db.CheckConstraint('actor_user_id != target_user_id', name='ck_social_relation_distinct_users'),
        db.CheckConstraint("relation_type IN ('follow', 'favorite', 'block')", name='ck_social_relation_type'),
        db.CheckConstraint("status IN ('pending', 'accepted')", name='ck_social_relation_status'),
    )

    actor_user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    target_user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    relation_type = db.Column(db.String(20), primary_key=True)
    status = db.Column(db.String(20), nullable=False, default='accepted')
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow, onupdate=datetime.utcnow)
