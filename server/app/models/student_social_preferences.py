from app import db


SOCIAL_PREFERENCE_DEFAULTS = {
    'findClassmates': True,
    'allowConnections': True,
    'onlineStatus': True,
    'teamRoomInvitations': True,
    'profileVisibility': 'classmates',
    'directMessages': 'classmates',
}


class StudentSocialPreferences(db.Model):
    __tablename__ = 'student_social_preferences'

    user_id = db.Column(db.String(36), db.ForeignKey('users.id'), primary_key=True)
    find_classmates = db.Column(db.Boolean, nullable=False, default=True)
    allow_connections = db.Column(db.Boolean, nullable=False, default=True)
    online_status = db.Column(db.Boolean, nullable=False, default=True)
    team_room_invitations = db.Column(db.Boolean, nullable=False, default=True)
    profile_visibility = db.Column(db.String(20), nullable=False, default='classmates')
    direct_messages = db.Column(db.String(20), nullable=False, default='classmates')

    def to_dict(self):
        return {
            'findClassmates': self.find_classmates,
            'allowConnections': self.allow_connections,
            'onlineStatus': self.online_status,
            'teamRoomInvitations': self.team_room_invitations,
            'profileVisibility': self.profile_visibility,
            'directMessages': self.direct_messages,
        }
