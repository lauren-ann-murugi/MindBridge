from app import db
import uuid


class StudentCourse(db.Model):
    __tablename__ = 'student_courses'

    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), nullable=False, index=True)
    name = db.Column(db.String(255), nullable=False)
    units = db.Column(db.JSON, nullable=False, default=list)
