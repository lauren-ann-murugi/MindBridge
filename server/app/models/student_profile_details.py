from app import db


class StudentProfileDetails(db.Model):
    __tablename__ = 'student_profile_details'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    age = db.Column(db.String(8))
    country = db.Column(db.String(120))
    updated_at = db.Column(db.DateTime)
