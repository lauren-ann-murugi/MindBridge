from app import db


class StudentCourseCollection(db.Model):
    __tablename__ = 'student_course_collections'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
