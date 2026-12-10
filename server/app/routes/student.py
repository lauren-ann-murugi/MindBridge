# from flask import request, jsonify
# from flask_jwt_extended import jwt_required, get_jwt_identity
# from app import db
# from app.models import User, Course, CourseEnrollment, Progress, Unit, Lesson
# from datetime import datetime
# from . import student_bp

# @student_bp.route('/dashboard', methods=['GET'])
# @jwt_required()
# def get_dashboard():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
                
#         if not user:
#             return jsonify({'error': 'User not found'}), 404
                
#         enrolled_courses = CourseEnrollment.query.filter_by(user_id=user.id).count()
#         return jsonify({
#             'user': user.to_dict(),
#             'stats': {
#                 'xp': user.xp,
#                 'streak': user.streak,
#                 'level': user.level,
#                 'completed_courses': enrolled_courses,
#                 'active_sessions': 0,
#             }
#         }), 200
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500

# @student_bp.route('/update-xp', methods=['POST'])
# @jwt_required()
# def update_xp():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
                
#         if not user:
#             return jsonify({'error': 'User not found'}), 404
                
#         data = request.get_json()
#         xp_amount = data.get('xp', 0)
#         user.xp += xp_amount
                
#         new_level = user.xp // 1000 + 1
#         if new_level > user.level:
#             user.level = new_level
                
#         user.updated_at = datetime.utcnow()
#         db.session.commit()
                
#         return jsonify({
#             'message': f'Added {xp_amount} XP',
#             'xp': user.xp,
#             'level': user.level
#         }), 200
#     except Exception as e:
#         db.session.rollback()
#         return jsonify({'error': str(e)}), 500

# @student_bp.route('/profile', methods=['GET'])
# @jwt_required()
# def get_profile():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
#         if not user:
#             return jsonify({'error': 'User not found'}), 404
#         return jsonify(user.to_dict()), 200
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500

# @student_bp.route('/courses', methods=['GET'])
# @jwt_required()
# def get_my_courses():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
#         if not user:
#             return jsonify({'error': 'User not found'}), 404

#         courses = [
#             {
#                 'id': course.id,
#                 'title': course.title,
#                 'description': course.description,
#                 'instructor_id': course.instructor_id,
#             }
#             for course in user.courses
#         ]
#         return jsonify({'courses': courses}), 200
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500











# from flask import request, jsonify
# from flask_jwt_extended import jwt_required, get_jwt_identity
# from app import db
# from app.models import User, Course, CourseEnrollment, Progress, Unit, Lesson
# from datetime import datetime
# from . import student_bp

# # ---------------------------------------------------------
# # ROUTE 1: Profile Stats (Maps to your frontend profile-stats fetch)
# # Removed manual 'OPTIONS' so flask-cors can handle preflights bypass-jwt
# # ---------------------------------------------------------
# @student_bp.route('/profile-stats/', methods=['GET'])
# @student_bp.route('/profile-stats', methods=['GET'])
# @jwt_required()
# def get_profile_stats():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
                
#         if not user:
#             return jsonify({'error': 'User not found'}), 404
                
#         enrolled_count = CourseEnrollment.query.filter_by(user_id=user.id).count()
        
#         # Formatted directly to fill your frontend state properties safely
#         return jsonify({
#             'loginStreak': getattr(user, 'streak', 0),
#             'currentFocusDepth': 6, # Fallback baseline integer metrics
#             'aggregateRetentionRate': 82, # Baseline analytics metric percentage
#             'xp': getattr(user, 'xp', 0),
#             'level': getattr(user, 'level', 1),
#             'completed_courses': enrolled_count
#         }), 200
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500


# # ---------------------------------------------------------
# # ROUTE 2: Course Manifest (Maps to your frontend courses fetch)
# # ---------------------------------------------------------
# @student_bp.route('/courses/', methods=['GET'])
# @student_bp.route('/courses', methods=['GET'])
# @jwt_required()
# def get_my_courses():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
#         if not user:
#             return jsonify({'error': 'User not found'}), 404

#         # Safeguard array mapping to guarantee an iterable collection goes back to Next.js
#         courses_list = []
#         if hasattr(user, 'courses') and user.courses:
#             for course in user.courses:
#                 # Deduce structural completion percentages if relationships exist
#                 progress_record = Progress.query.filter_by(user_id=user.id, course_id=course.id).first()
#                 progress_pct = progress_record.percentage if progress_record else 35

#                 courses_list.append({
#                     'id': course.id,
#                     'title': course.title,
#                     'description': getattr(course, 'description', ''),
#                     'progress': progress_pct
#                 })
        
#         # Return as a clean JSON array structure so Array.isArray() validation passes on the frontend
#         return jsonify(courses_list), 200
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500     


# # ---------------------------------------------------------
# # ROUTE 3: Missing Active Track (Maps to your frontend courses/active fetch)
# # ---------------------------------------------------------
# @student_bp.route('/courses/active/', methods=['GET'])
# @student_bp.route('/courses/active', methods=['GET'])
# @jwt_required()
# def get_active_course():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
#         if not user:
#             return jsonify({'error': 'User not found'}), 404

#         # Grabs the most recently touched or enrolled course layout
#         latest_enrollment = CourseEnrollment.query.filter_by(user_id=user.id).order_by(CourseEnrollment.id.desc()).first()
        
#         if latest_enrollment:
#             active_course = Course.query.get(latest_enrollment.course_id)
#             return jsonify({
#                 'id': active_course.id,
#                 'courseName': active_course.title
#             }), 200
            
#         return jsonify({'courseName': 'No Enrolled Core Tracks Found'}), 200
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500


# # ---------------------------------------------------------
# # PRE-EXISTING ORIGINAL UTILITY ROUTE CONFIGURATIONS
# # ---------------------------------------------------------
# @student_bp.route('/dashboard', methods=['GET'])
# @jwt_required()
# def get_dashboard():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
#         if not user:
#             return jsonify({'error': 'User not found'}), 404
#         enrolled_courses = CourseEnrollment.query.filter_by(user_id=user.id).count()
#         return jsonify({
#             'user': user.to_dict() if hasattr(user, 'to_dict') else {},
#             'stats': {'xp': user.xp, 'streak': user.streak, 'level': user.level, 'completed_courses': enrolled_courses, 'active_sessions': 0}
#         }), 200
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500

# @student_bp.route('/update-xp', methods=['POST'])
# @jwt_required()
# def update_xp():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
#         if not user:
#             return jsonify({'error': 'User not found'}), 404
                
#         data = request.get_json()
#         xp_amount = data.get('xp', 0)
#         user.xp += xp_amount
                
#         new_level = user.xp // 1000 + 1
#         if new_level > user.level:
#             user.level = new_level
                
#         user.updated_at = datetime.utcnow()
#         db.session.commit()
                
#         return jsonify({'message': f'Added {xp_amount} XP', 'xp': user.xp, 'level': user.level}), 200
#     except Exception as e:
#         db.session.rollback()
#         return jsonify({'error': str(e)}), 500

# @student_bp.route('/profile', methods=['GET'])
# @jwt_required()
# def get_profile():
#     try:
#         user_id = get_jwt_identity()
#         user = User.query.get(user_id)
#         if not user:
#             return jsonify({'error': 'User not found'}), 404
#         return jsonify(user.to_dict()), 200
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500













from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import AITwinPreferences, User, Course, CourseEnrollment, DailyStudyActivity, Progress, Unit, Lesson, StudentCourse, StudentCourseCollection, StudentLearningPreferences, StudentProfileDetails, StudentActivityPreferences, StudentBattleResult, StudentQuizAttempt, TeamRoom, TeamRoomMembership, UserPin, SessionHistory, StudentSocialPreferences, StudentSocialRelation
from app.models.ai_twin_preferences import AI_TWIN_DEFAULTS
from app.models.student_social_preferences import SOCIAL_PREFERENCE_DEFAULTS
from datetime import date, datetime, timedelta, timezone
import uuid
import re
import json
from sqlalchemy.exc import IntegrityError
from sqlalchemy import or_
from . import student_bp

def _serialize_student_course(course):
    return {
        'id': course.id,
        'name': course.name,
        'units': course.units or [],
    }


def _social_preferences_for(user_id):
    preferences = StudentSocialPreferences.query.get(user_id)
    return preferences.to_dict() if preferences else SOCIAL_PREFERENCE_DEFAULTS.copy()


def _social_user_list(relations, user_id_field):
    user_ids = [getattr(relation, user_id_field) for relation in relations]
    if not user_ids:
        return []
    users = (
        User.query
        .filter(User.id.in_(user_ids), User.is_active.is_(True))
        .order_by(User.full_name)
        .all()
    )
    return [
        {'id': user.id, 'name': user.full_name, 'level': user.level or 0}
        for user in users
    ]


def _social_data_for(user_id):
    accepted_followers = StudentSocialRelation.query.filter_by(
        target_user_id=user_id, relation_type='follow', status='accepted'
    ).all()
    accepted_following = StudentSocialRelation.query.filter_by(
        actor_user_id=user_id, relation_type='follow', status='accepted'
    ).all()
    favorites = StudentSocialRelation.query.filter_by(
        actor_user_id=user_id, relation_type='favorite'
    ).all()
    blocked = StudentSocialRelation.query.filter_by(
        actor_user_id=user_id, relation_type='block'
    ).all()
    incoming_requests = StudentSocialRelation.query.filter_by(
        target_user_id=user_id, relation_type='follow', status='pending'
    ).all()
    outgoing_requests = StudentSocialRelation.query.filter_by(
        actor_user_id=user_id, relation_type='follow', status='pending'
    ).all()

    return {
        'followers': _social_user_list(accepted_followers, 'actor_user_id'),
        'following': _social_user_list(accepted_following, 'target_user_id'),
        'favorites': _social_user_list(favorites, 'target_user_id'),
        'blocked': _social_user_list(blocked, 'target_user_id'),
        'incomingRequests': _social_user_list(incoming_requests, 'actor_user_id'),
        'outgoingRequests': _social_user_list(outgoing_requests, 'target_user_id'),
    }


def _social_accounts_blocked_between(first_user_id, second_user_id):
    return StudentSocialRelation.query.filter(
        StudentSocialRelation.relation_type == 'block',
        or_(
            (StudentSocialRelation.actor_user_id == first_user_id)
            & (StudentSocialRelation.target_user_id == second_user_id),
            (StudentSocialRelation.actor_user_id == second_user_id)
            & (StudentSocialRelation.target_user_id == first_user_id),
        ),
    ).first() is not None


def _student_is_discoverable_to(viewer, candidate):
    preferences = StudentSocialPreferences.query.get(candidate.id)
    if preferences:
        if not preferences.find_classmates or preferences.profile_visibility == 'private':
            return False
        if preferences.profile_visibility == 'everyone':
            return True

    viewer_institution = (viewer.institution or '').strip().casefold()
    candidate_institution = (candidate.institution or '').strip().casefold()
    if viewer_institution and viewer_institution == candidate_institution:
        return True

    viewer_course_ids = {
        course_id for (course_id,) in db.session.query(CourseEnrollment.course_id)
        .filter_by(user_id=viewer.id)
        .all()
    }
    if not viewer_course_ids:
        return False
    return CourseEnrollment.query.filter(
        CourseEnrollment.user_id == candidate.id,
        CourseEnrollment.course_id.in_(viewer_course_ids),
    ).first() is not None

def _learning_preferences_for(user_id):
    preferences = StudentLearningPreferences.query.get(user_id)
    if preferences:
        return preferences
    return {
        'preferred_courses': '',
        'learning_goals': '',
        'daily_study_target': 30,
        'study_reminder_schedule': '18:00',
        'study_reminders_enabled': True,
        'notification_sound': True,
        'notification_preferences': '{}',
    }

NOTIFICATION_PREFERENCE_DEFAULTS = {
    'notifications': True,
    'assignmentAlerts': True,
    'battleInvitations': True,
    'streakWarnings': True,
    'resourceNotifications': True,
    'systemAlerts': True,
    'emailNotifications': True,
    'notificationSound': True,
    'quietHours': False,
    'quietHoursStart': '22:00',
    'quietHoursEnd': '07:00',
    'notificationDigest': 'instant',
    'browserNotifications': False,
}

def _notification_preferences_for(preferences):
    raw = (
        preferences['notification_preferences']
        if isinstance(preferences, dict)
        else getattr(preferences, 'notification_preferences', '{}')
    )
    try:
        saved = json.loads(raw or '{}')
    except (TypeError, json.JSONDecodeError):
        saved = {}
    return {**NOTIFICATION_PREFERENCE_DEFAULTS, **(
        saved if isinstance(saved, dict) else {}
    )}

def _study_activity_payload(user_id, study_date, seconds_studied):
    preferences = _learning_preferences_for(user_id)
    notification_preferences = _notification_preferences_for(preferences)
    ai_twin_preferences = AITwinPreferences.query.get(user_id)
    ai_twin_values = ai_twin_preferences.to_dict() if ai_twin_preferences else AI_TWIN_DEFAULTS
    target_minutes = (
        preferences['daily_study_target']
        if isinstance(preferences, dict)
        else preferences.daily_study_target
    )
    learning_goal = (
        preferences['learning_goals']
        if isinstance(preferences, dict)
        else preferences.learning_goals
    )
    return {
        'study_date': study_date.isoformat(),
        'seconds_studied': seconds_studied,
        'hours_studied': round(seconds_studied / 3600, 2),
        'target_minutes': target_minutes,
        'target_reached': seconds_studied >= target_minutes * 60,
        'learning_goal': learning_goal,
        'goal_achieved': bool(learning_goal.strip()) and seconds_studied >= target_minutes * 60,
        'study_reminder_schedule': (
            preferences['study_reminder_schedule']
            if isinstance(preferences, dict)
            else preferences.study_reminder_schedule
        ),
        'study_reminders_enabled': (
            preferences['study_reminders_enabled']
            if isinstance(preferences, dict)
            else preferences.study_reminders_enabled
        ),
        'notification_sound': (
            preferences['notification_sound']
            if isinstance(preferences, dict)
            else preferences.notification_sound
        ),
        'ai_reminder_frequency': ai_twin_values['aiReminderFrequency'],
        'ai_weak_topics': ai_twin_values['aiWeakTopics'],
        'notification_preferences': notification_preferences,
    }


def _study_streaks(study_dates):
    dates = sorted(set(study_dates))
    if not dates:
        return 0, 0

    date_set = set(dates)
    longest = current = 0
    previous = None
    for study_date in dates:
        current = current + 1 if previous and study_date == previous + timedelta(days=1) else 1
        longest = max(longest, current)
        previous = study_date

    today = date.today()
    streak_date = today if today in date_set else today - timedelta(days=1)
    current_streak = 0
    while streak_date in date_set:
        current_streak += 1
        streak_date -= timedelta(days=1)
    return current_streak, longest


def _course_progress_percentage(user_id, course_id):
    progress_records = (
        Progress.query
        .join(Lesson, Progress.lesson_id == Lesson.id)
        .join(Unit, Lesson.unit_id == Unit.id)
        .filter(Progress.user_id == user_id, Unit.course_id == course_id)
        .all()
    )
    if not progress_records:
        return 0

    progress_values = [
        100 if record.completed else min(100, max(0, record.completion_percentage or 0))
        for record in progress_records
    ]
    return round(sum(progress_values) / len(progress_values))


@student_bp.route('/activity-metrics', methods=['GET', 'PUT'])
@jwt_required()
def activity_metrics():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    preferences = StudentActivityPreferences.query.get(user_id)
    if request.method == 'PUT':
        data = request.get_json(silent=True) or {}
        visibility = data.get('progressVisibility')
        if visibility not in {'private', 'connections', 'everyone'}:
            return jsonify({'error': 'Progress visibility must be private, connections, or everyone'}), 400
        try:
            if not preferences:
                preferences = StudentActivityPreferences(user_id=user_id)
                db.session.add(preferences)
            preferences.progress_visibility = visibility
            db.session.commit()
        except Exception:
            db.session.rollback()
            return jsonify({'error': 'Could not save progress visibility'}), 500
        return jsonify({'progressVisibility': preferences.progress_visibility}), 200

    activities = DailyStudyActivity.query.filter_by(user_id=user_id).all()
    total_study_seconds = sum(activity.seconds_studied for activity in activities)
    current_streak, longest_streak = _study_streaks(
        activity.study_date
        for activity in activities
        if activity.seconds_studied > 0
    )

    battle_results = StudentBattleResult.query.filter_by(user_id=user_id).all()
    quiz_attempts = StudentQuizAttempt.query.filter_by(user_id=user_id).all()
    battle_questions = sum(result.questions_answered for result in battle_results)
    battle_correct = sum(result.correct_answers for result in battle_results)
    quiz_questions = sum(attempt.question_count for attempt in quiz_attempts)
    quiz_correct = sum(attempt.correct_answers for attempt in quiz_attempts)
    total_questions = battle_questions + quiz_questions
    correct_answers = battle_correct + quiz_correct
    completed_progress = Progress.query.filter_by(user_id=user_id).all()
    course_progress = round(
        sum(
            100 if progress.completed else min(100, max(0, progress.completion_percentage or 0))
            for progress in completed_progress
        ) / len(completed_progress)
    ) if completed_progress else 0

    room_ids = [
        membership.team_room_id
        for membership in TeamRoomMembership.query.filter_by(user_id=user_id).all()
    ]
    focus_partners = {}
    if room_ids:
        for membership in TeamRoomMembership.query.filter(
            TeamRoomMembership.team_room_id.in_(room_ids),
            TeamRoomMembership.user_id != user_id,
        ).all():
            if membership.user_id in focus_partners:
                continue
            partner = User.query.get(membership.user_id)
            room = TeamRoom.query.get(membership.team_room_id)
            if partner:
                focus_partners[partner.id] = {
                    'id': partner.id,
                    'name': partner.full_name,
                    'status': f'In {room.name}' if room else 'Team room member',
                }

    earned_achievements = []
    completed_lessons = sum(progress.completed for progress in completed_progress)
    if completed_lessons:
        earned_achievements.append({
            'id': 'first-lesson',
            'title': 'First lesson completed',
            'description': 'Completed your first lesson.',
        })
    if total_study_seconds >= 3600:
        earned_achievements.append({
            'id': 'first-study-hour',
            'title': 'First study hour',
            'description': 'Logged one hour of focused study time.',
        })
    if battle_results:
        earned_achievements.append({
            'id': 'first-battle',
            'title': 'First study battle',
            'description': 'Completed your first study battle.',
        })
    if quiz_attempts:
        earned_achievements.append({
            'id': 'first-quiz',
            'title': 'First quiz completed',
            'description': 'Submitted your first quiz.',
        })

    return jsonify({
        'hoursSpent': round(total_study_seconds / 3600, 2),
        'achievements': earned_achievements,
        'focusPartners': list(focus_partners.values()),
        'questionsAnswered': total_questions,
        'correctAnswerRate': round(correct_answers / total_questions * 100) if total_questions else 0,
        'currentStreak': current_streak,
        'longestStreak': longest_streak,
        'xp': user.xp or 0,
        'level': user.level or 0,
        'battlesCompleted': len(battle_results),
        'battleWins': sum(result.outcome == 'win' for result in battle_results),
        'battleLosses': sum(result.outcome == 'loss' for result in battle_results),
        'courseProgress': course_progress,
        'quizPerformance': round(quiz_correct / quiz_questions * 100) if quiz_questions else 0,
        'progressVisibility': preferences.progress_visibility if preferences else 'private',
    }), 200


@student_bp.route('/activity-metrics/battle-results', methods=['POST'])
@jwt_required()
def save_battle_result():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    data = request.get_json(silent=True) or {}
    client_result_id = data.get('client_result_id')
    battle_name = data.get('battle_name')
    course = data.get('course', '')
    questions_answered = data.get('questions_answered')
    correct_answers = data.get('correct_answers')
    duration_seconds = data.get('duration_seconds', 0)
    if not isinstance(client_result_id, str) or not client_result_id.strip() or len(client_result_id) > 64:
        return jsonify({'error': 'A valid battle result ID is required'}), 400
    if not isinstance(battle_name, str) or not battle_name.strip() or len(battle_name.strip()) > 255:
        return jsonify({'error': 'Battle name is required and must be 255 characters or fewer'}), 400
    if not isinstance(course, str) or len(course) > 255:
        return jsonify({'error': 'Course must be 255 characters or fewer'}), 400
    if (
        isinstance(questions_answered, bool)
        or not isinstance(questions_answered, int)
        or not 1 <= questions_answered <= 100
        or isinstance(correct_answers, bool)
        or not isinstance(correct_answers, int)
        or not 0 <= correct_answers <= questions_answered
        or isinstance(duration_seconds, bool)
        or not isinstance(duration_seconds, int)
        or not 0 <= duration_seconds <= 86400
    ):
        return jsonify({'error': 'Battle result totals are invalid'}), 400

    existing_result = StudentBattleResult.query.filter_by(
        user_id=user_id,
        client_result_id=client_result_id.strip(),
    ).first()
    if existing_result:
        return jsonify({
            'already_recorded': True,
            'xp_earned': existing_result.xp_earned,
            'outcome': existing_result.outcome,
        }), 200

    outcome = (
        'win' if correct_answers * 2 > questions_answered
        else 'loss' if correct_answers * 2 < questions_answered
        else 'draw'
    )
    xp_earned = correct_answers * 20
    result = StudentBattleResult(
        user_id=user_id,
        client_result_id=client_result_id.strip(),
        battle_name=battle_name.strip(),
        course=course.strip(),
        questions_answered=questions_answered,
        correct_answers=correct_answers,
        xp_earned=xp_earned,
        duration_seconds=duration_seconds,
        outcome=outcome,
    )
    user.xp = (user.xp or 0) + xp_earned
    db.session.add(result)
    try:
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        existing_result = StudentBattleResult.query.filter_by(
            user_id=user_id,
            client_result_id=client_result_id.strip(),
        ).first()
        if existing_result:
            return jsonify({
                'already_recorded': True,
                'xp_earned': existing_result.xp_earned,
                'outcome': existing_result.outcome,
            }), 200
        return jsonify({'error': 'Could not record battle result'}), 500
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Could not record battle result'}), 500

    return jsonify({
        'already_recorded': False,
        'xp_earned': xp_earned,
        'total_xp': user.xp,
        'outcome': outcome,
    }), 201

@student_bp.route('/profile-stats', methods=['GET'])
@jwt_required()
def get_profile_stats():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user: return jsonify({'error': 'User not found'}), 404
    
    enrolled_count = CourseEnrollment.query.filter_by(user_id=user.id).count()
    week_start = date.today() - timedelta(days=6)
    weekly_study_seconds = sum(
        activity.seconds_studied
        for activity in DailyStudyActivity.query.filter(
            DailyStudyActivity.user_id == user_id,
            DailyStudyActivity.study_date >= week_start,
        ).all()
    )
    learning_preferences = StudentLearningPreferences.query.get(user_id)
    return jsonify({
        'loginStreak': getattr(user, 'streak', 0),
        'currentFocusDepth': 6,
        'aggregateRetentionRate': 82,
        'xp': getattr(user, 'xp', 0),
        'level': getattr(user, 'level', 1),
        'completed_courses': enrolled_count,
        'weeklyStudyHours': round(weekly_study_seconds / 3600, 1),
        'courseOfStudy': user.major or '',
        'enrolledCourses': [
            course.name for course in StudentCourse.query.filter_by(user_id=user_id).order_by(StudentCourse.name).all()
        ],
        'preferredCourses': learning_preferences.preferred_courses if learning_preferences else '',
    }), 200

@student_bp.route('/courses', methods=['GET'])
@jwt_required()
def get_my_courses():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user: return jsonify({'error': 'User not found'}), 404

    courses_list = [{
        'id': course.id,
        'title': course.title,
        'description': course.description or '',
        'progress': _course_progress_percentage(user.id, course.id),
    } for course in user.courses]
    return jsonify(courses_list), 200

@student_bp.route('/courses/active', methods=['GET'])
@jwt_required()
def get_active_course():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    
    # Check if user has a set preference
    if getattr(user, 'last_accessed_course_id', None):
        active = Course.query.get(user.last_accessed_course_id)
        if active:
            return jsonify({'id': active.id, 'courseName': active.title}), 200

    # Fallback to latest enrollment
    latest = CourseEnrollment.query.filter_by(user_id=user.id).order_by(CourseEnrollment.id.desc()).first()
    if latest:
        active = Course.query.get(latest.course_id)
        return jsonify({'id': active.id, 'courseName': active.title}), 200

    profile_course = StudentCourse.query.filter_by(user_id=user_id).order_by(StudentCourse.name).first()
    if profile_course:
        return jsonify({'id': profile_course.id, 'courseName': profile_course.name}), 200
            
    return jsonify({'courseName': 'No Enrolled Core Tracks Found'}), 200

@student_bp.route('/courses/set-active', methods=['POST'])
@jwt_required()
def set_active_course():
    data = request.get_json()
    course_id = data.get('course_id')
    user_id = get_jwt_identity()
    
    user = User.query.get(user_id)
    # Ensure this column exists in models/user.py
    user.last_accessed_course_id = course_id 
    db.session.commit()
    
    return jsonify({"status": "success", "message": "Context updated"}), 200

@student_bp.route('/dashboard', methods=['GET'])
@jwt_required()
def get_dashboard():
    user = User.query.get(get_jwt_identity())
    return jsonify({'user': user.to_dict() if hasattr(user, 'to_dict') else {}, 'stats': {'xp': user.xp}})

@student_bp.route('/settings', methods=['GET', 'PUT'])
@jwt_required()
def student_settings():
    user = User.query.get(get_jwt_identity())
    if not user:
        return jsonify({'error': 'User not found'}), 404

    profile_details = StudentProfileDetails.query.filter_by(user_id=user.id).first()

    if request.method == 'PUT':
        data = request.get_json(silent=True) or {}
        learning_preference_values = {}
        ai_twin_values = {}
        social_preference_values = {}

        ai_twin_text_limits = {
            'aiTwinName': ('ai_twin_name', 80),
            'aiPreferredSubjects': ('preferred_subjects', 500),
            'aiWeakTopics': ('weak_topics', 500),
        }
        for field, (model_field, max_length) in ai_twin_text_limits.items():
            if field not in data:
                continue
            value = data[field]
            if not isinstance(value, str):
                return jsonify({'error': f'{field} must be text'}), 400
            value = value.strip()
            if field == 'aiTwinName' and not value:
                return jsonify({'error': 'AI Twin name cannot be empty'}), 400
            if len(value) > max_length:
                return jsonify({'error': f'{field} must be {max_length} characters or fewer'}), 400
            ai_twin_values[model_field] = value

        ai_twin_options = {
            'aiPersonality': ('personality', {'friendly', 'direct', 'patient', 'challenging'}),
            'aiResponseDetail': ('response_detail', {'concise', 'balanced', 'detailed'}),
            'aiTeachingStyle': ('teaching_style', {'examples', 'step-by-step', 'questions', 'summaries'}),
            'aiDifficulty': ('difficulty', {'adaptive', 'beginner', 'advanced'}),
            'aiAssistanceLevel': ('assistance_level', {'low', 'balanced', 'high'}),
            'aiQuizPreference': ('quiz_preference', {'mixed', 'multiple-choice', 'short-answer'}),
            'aiReminderFrequency': ('reminder_frequency', {'never', 'daily', 'weekly'}),
            'aiLanguage': ('language', {'English', 'French', 'Spanish', 'Swahili'}),
        }
        for field, (model_field, allowed_values) in ai_twin_options.items():
            if field not in data:
                continue
            value = data[field]
            if not isinstance(value, str) or value not in allowed_values:
                return jsonify({'error': f'{field} has an unsupported value'}), 400
            ai_twin_values[model_field] = value

        ai_twin_booleans = {
            'aiPersonalization': 'personalization',
            'aiProgressTracking': 'progress_tracking',
            'autoSaveNotes': 'auto_save_notes',
        }
        for field, model_field in ai_twin_booleans.items():
            if field not in data:
                continue
            if not isinstance(data[field], bool):
                return jsonify({'error': f'{field} must be true or false'}), 400
            ai_twin_values[model_field] = data[field]

        social_preference_booleans = {
            'findClassmates': 'find_classmates',
            'allowConnections': 'allow_connections',
            'onlineStatus': 'online_status',
            'teamRoomInvitations': 'team_room_invitations',
        }
        for field, model_field in social_preference_booleans.items():
            if field not in data:
                continue
            if not isinstance(data[field], bool):
                return jsonify({'error': f'{field} must be true or false'}), 400
            social_preference_values[model_field] = data[field]

        social_preference_options = {
            'profileVisibility': ('profile_visibility', {'private', 'classmates', 'everyone'}),
            'directMessages': ('direct_messages', {'nobody', 'classmates', 'everyone'}),
        }
        for field, (model_field, allowed_values) in social_preference_options.items():
            if field not in data:
                continue
            value = data[field]
            if not isinstance(value, str) or value not in allowed_values:
                return jsonify({'error': f'{field} has an unsupported value'}), 400
            social_preference_values[model_field] = value

        for field in ('preferredCourses', 'learningGoals'):
            if field in data:
                if not isinstance(data[field], str):
                    return jsonify({'error': f'{field} must be text'}), 400
                max_length = 1000 if field == 'preferredCourses' else 5000
                if len(data[field]) > max_length:
                    return jsonify({'error': f'{field} must be {max_length} characters or fewer'}), 400
                learning_preference_values[field] = data[field].strip()

        if 'dailyStudyTarget' in data:
            try:
                target_minutes = int(data['dailyStudyTarget'])
            except (TypeError, ValueError):
                return jsonify({'error': 'Daily study target must be a whole number between 5 and 480'}), 400
            if isinstance(data['dailyStudyTarget'], bool) or not 5 <= target_minutes <= 480:
                return jsonify({'error': 'Daily study target must be a whole number between 5 and 480'}), 400
            learning_preference_values['dailyStudyTarget'] = target_minutes

        if 'studyReminderSchedule' in data:
            schedule = data['studyReminderSchedule']
            if not isinstance(schedule, str) or not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?', schedule):
                return jsonify({'error': 'Study reminder schedule must be a valid 24-hour time'}), 400
            learning_preference_values['studyReminderSchedule'] = schedule

        for field in ('studyRemindersEnabled', 'notificationSound'):
            if field in data:
                if not isinstance(data[field], bool):
                    return jsonify({'error': f'{field} must be true or false'}), 400
                learning_preference_values[field] = data[field]

        if 'notificationPreferences' in data:
            notification_preferences = data['notificationPreferences']
            if not isinstance(notification_preferences, dict):
                return jsonify({'error': 'notificationPreferences must be an object'}), 400
            allowed_boolean_fields = {
                'notifications', 'assignmentAlerts', 'battleInvitations', 'streakWarnings',
                'resourceNotifications', 'systemAlerts', 'emailNotifications',
                'notificationSound', 'quietHours', 'browserNotifications',
            }
            normalized_preferences = {}
            for field in allowed_boolean_fields:
                if field in notification_preferences:
                    if not isinstance(notification_preferences[field], bool):
                        return jsonify({'error': f'{field} must be true or false'}), 400
                    normalized_preferences[field] = notification_preferences[field]
            for field in ('quietHoursStart', 'quietHoursEnd'):
                if field in notification_preferences:
                    value = notification_preferences[field]
                    if not isinstance(value, str) or not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d', value):
                        return jsonify({'error': f'{field} must be a valid 24-hour time'}), 400
                    normalized_preferences[field] = value
            if 'notificationDigest' in notification_preferences:
                digest = notification_preferences['notificationDigest']
                if digest not in {'instant', 'daily'}:
                    return jsonify({'error': 'notificationDigest must be instant or daily'}), 400
                normalized_preferences['notificationDigest'] = digest
            learning_preference_values['notificationPreferences'] = json.dumps(
                {**NOTIFICATION_PREFERENCE_DEFAULTS, **normalized_preferences},
                sort_keys=True,
            )

        full_name = data.get('name') or data.get('full_name')
        institution = data.get('institution')
        major = (
            data.get('courseOfStudy')
            if 'courseOfStudy' in data
            else data.get('major') or data.get('course')
        )
        academic_level = data.get('academicLevel') or data.get('academic_level')
        email = data.get('email')

        current_profile = {
            'name': user.full_name or '',
            'age': profile_details.age if profile_details and profile_details.age else '',
            'country': profile_details.country if profile_details and profile_details.country else '',
            'institution': user.institution or '',
            'courseOfStudy': user.major or '',
        }
        requested_profile = {
            'name': full_name if full_name is not None else current_profile['name'],
            'age': data.get('age', current_profile['age']),
            'country': data.get('country', current_profile['country']),
            'institution': institution if institution is not None else current_profile['institution'],
            'courseOfStudy': major if major is not None else current_profile['courseOfStudy'],
        }
        requested_profile = {
            field: str(value or '').strip()
            for field, value in requested_profile.items()
        }
        profile_changed = requested_profile != current_profile
        now = datetime.utcnow()
        unlock_at = (
            profile_details.updated_at + timedelta(days=14)
            if profile_details and profile_details.updated_at
            else None
        )

        if profile_changed and unlock_at and now < unlock_at:
            return jsonify({
                'error': 'Profile details can only be updated once every 14 days.',
                'profileDetailsEditableAt': unlock_at.replace(tzinfo=timezone.utc).isoformat(),
            }), 423

        initialize_profile_lock = (
            data.get('saveProfileDetails') is True
            and not (profile_details and profile_details.updated_at)
        )
        if profile_changed or initialize_profile_lock:
            if not profile_details:
                profile_details = StudentProfileDetails(user_id=user.id)
                db.session.add(profile_details)
            profile_details.age = requested_profile['age'] or None
            profile_details.country = requested_profile['country'] or None
            profile_details.updated_at = now

        if full_name is not None:
            user.full_name = full_name.strip()
        if institution is not None:
            user.institution = institution.strip() or None
        if major is not None:
            user.major = major.strip() or None
        if academic_level is not None:
            user.academic_level = academic_level.strip() or None
        if email and email != user.email:
            if User.query.filter_by(email=email).first():
                return jsonify({'error': 'Email already in use'}), 409
            user.email = email.strip()

        try:
            if learning_preference_values:
                preferences = StudentLearningPreferences.query.get(user.id)
                if not preferences:
                    preferences = StudentLearningPreferences(user_id=user.id)
                    db.session.add(preferences)
                preference_fields = {
                    'preferredCourses': 'preferred_courses',
                    'learningGoals': 'learning_goals',
                    'dailyStudyTarget': 'daily_study_target',
                    'studyReminderSchedule': 'study_reminder_schedule',
                    'studyRemindersEnabled': 'study_reminders_enabled',
                    'notificationSound': 'notification_sound',
                    'notificationPreferences': 'notification_preferences',
                }
                for field, value in learning_preference_values.items():
                    setattr(preferences, preference_fields[field], value)
            if ai_twin_values:
                ai_twin_preferences = AITwinPreferences.query.get(user.id)
                if not ai_twin_preferences:
                    ai_twin_preferences = AITwinPreferences(user_id=user.id)
                    db.session.add(ai_twin_preferences)
                for field, value in ai_twin_values.items():
                    setattr(ai_twin_preferences, field, value)
            if social_preference_values:
                social_preferences = StudentSocialPreferences.query.get(user.id)
                if not social_preferences:
                    social_preferences = StudentSocialPreferences(user_id=user.id)
                    db.session.add(social_preferences)
                for field, value in social_preference_values.items():
                    setattr(social_preferences, field, value)
            db.session.commit()
        except Exception:
            db.session.rollback()
            return jsonify({'error': 'Could not save profile settings'}), 500

    profile_unlock_at = (
        profile_details.updated_at + timedelta(days=14)
        if profile_details and profile_details.updated_at
        else None
    )
    profile_locked = bool(profile_unlock_at and datetime.utcnow() < profile_unlock_at)

    collection = StudentCourseCollection.query.get(user.id)
    if not collection:
        collection = StudentCourseCollection(user_id=user.id)
        db.session.add(collection)
        has_courses = StudentCourse.query.filter_by(user_id=user.id).first()
        if not has_courses and user.major and user.major.strip():
            db.session.add(StudentCourse(user_id=user.id, name=user.major.strip(), units=[]))
        try:
            db.session.commit()
        except Exception:
            db.session.rollback()
            return jsonify({'error': 'Could not initialize enrolled courses'}), 500

    enrolled_courses = StudentCourse.query.filter_by(user_id=user.id).order_by(StudentCourse.name).all()
    enrolled_courses_data = [_serialize_student_course(course) for course in enrolled_courses]
    learning_preferences = _learning_preferences_for(user.id)
    preference_value = lambda key: learning_preferences[key] if isinstance(learning_preferences, dict) else getattr(learning_preferences, key)
    notification_preferences = _notification_preferences_for(learning_preferences)
    ai_twin_preferences = AITwinPreferences.query.get(user.id)

    return jsonify({
        **user.to_dict(),
        'name': user.full_name,
        'age': profile_details.age if profile_details and profile_details.age else '',
        'country': profile_details.country if profile_details and profile_details.country else '',
        'courseOfStudy': user.major or '',
        'academicLevel': user.academic_level or '',
        'courses': enrolled_courses_data,
        'preferredCourses': preference_value('preferred_courses'),
        'learningGoals': preference_value('learning_goals'),
        'dailyStudyTarget': preference_value('daily_study_target'),
        'studyReminderSchedule': preference_value('study_reminder_schedule'),
        'studyRemindersEnabled': preference_value('study_reminders_enabled'),
        'notificationSound': preference_value('notification_sound'),
        'notificationPreferences': notification_preferences,
        **(ai_twin_preferences.to_dict() if ai_twin_preferences else AI_TWIN_DEFAULTS),
        **_social_preferences_for(user.id),
        'level': user.level or 0,
        'profileDetailsEditableAt': profile_unlock_at.replace(tzinfo=timezone.utc).isoformat() if profile_unlock_at else None,
        'profileDetailsLocked': profile_locked,
    }), 200

@student_bp.route('/enrolled-courses', methods=['POST', 'PUT'])
@jwt_required()
def enrolled_courses():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    data = request.get_json(silent=True) or {}

    if request.method == 'POST':
        name = data.get('name')
        if not isinstance(name, str) or not name.strip() or len(name.strip()) > 255:
            return jsonify({'error': 'Course name must be between 1 and 255 characters'}), 400

        normalized_name = name.strip()
        collection = StudentCourseCollection.query.get(user.id)
        if not collection:
            db.session.add(StudentCourseCollection(user_id=user.id))
        existing = StudentCourse.query.filter_by(user_id=user.id).all()
        if not existing and user.major and user.major.strip():
            profile_course = StudentCourse(user_id=user.id, name=user.major.strip(), units=[])
            db.session.add(profile_course)
            existing.append(profile_course)
        course = next((item for item in existing if item.name.casefold() == normalized_name.casefold()), None)
        if course:
            try:
                db.session.commit()
            except Exception:
                db.session.rollback()
                return jsonify({'error': 'Could not save enrolled courses'}), 500
            return jsonify({'course': _serialize_student_course(course), 'already_enrolled': True}), 200

        course = StudentCourse(user_id=user.id, name=normalized_name, units=[])
        db.session.add(course)
        try:
            db.session.commit()
        except Exception:
            db.session.rollback()
            return jsonify({'error': 'Could not save enrolled course'}), 500
        return jsonify({'course': _serialize_student_course(course), 'already_enrolled': False}), 201

    courses = data.get('courses')
    if not isinstance(courses, list):
        return jsonify({'error': 'Courses must be a list'}), 400

    validated_courses = []
    seen_names = set()
    for item in courses:
        if not isinstance(item, dict):
            return jsonify({'error': 'Each course must be an object'}), 400
        name = item.get('name')
        units = item.get('units', [])
        if not isinstance(name, str) or not name.strip() or len(name.strip()) > 255 or not isinstance(units, list):
            return jsonify({'error': 'Each course requires a name and a list of units'}), 400
        normalized_name = name.strip()
        if normalized_name.casefold() in seen_names:
            return jsonify({'error': 'Course names must be unique'}), 400
        seen_names.add(normalized_name.casefold())

        validated_units = []
        for unit in units:
            if (
                not isinstance(unit, dict)
                or not isinstance(unit.get('name'), str)
                or not unit['name'].strip()
                or len(unit['name'].strip()) > 255
            ):
                return jsonify({'error': 'Each unit requires a name'}), 400
            validated_units.append({
                'id': str(unit.get('id') or uuid.uuid4()),
                'name': unit['name'].strip(),
            })
        validated_courses.append({
            'id': str(item.get('id') or uuid.uuid4()),
            'name': normalized_name,
            'units': validated_units,
        })

    try:
        collection = StudentCourseCollection.query.get(user.id)
        if not collection:
            db.session.add(StudentCourseCollection(user_id=user.id))
        StudentCourse.query.filter_by(user_id=user.id).delete()
        db.session.add_all([
            StudentCourse(
                id=course['id'],
                user_id=user.id,
                name=course['name'],
                units=course['units'],
            )
            for course in validated_courses
        ])
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Could not save enrolled courses'}), 500

    return jsonify({'courses': validated_courses}), 200

@student_bp.route('/study-activity', methods=['GET', 'POST'])
@jwt_required()
def study_activity():
    user_id = get_jwt_identity()
    data = request.get_json(silent=True) or {}
    raw_date = request.args.get('date') if request.method == 'GET' else data.get('study_date')
    try:
        study_date = date.fromisoformat(raw_date) if raw_date else date.today()
    except (TypeError, ValueError):
        return jsonify({'error': 'Study date must use YYYY-MM-DD format'}), 400

    activity = DailyStudyActivity.query.filter_by(user_id=user_id, study_date=study_date).first()
    if request.method == 'GET':
        return jsonify(_study_activity_payload(
            user_id,
            study_date,
            activity.seconds_studied if activity else 0,
        )), 200

    is_active = data.get('active')
    if not isinstance(is_active, bool):
        return jsonify({'error': 'active must be true or false'}), 400

    now = datetime.utcnow()
    try:
        if not activity:
            activity = DailyStudyActivity(user_id=user_id, study_date=study_date)
            db.session.add(activity)
        if activity.last_heartbeat_at:
            elapsed = max(0, min(int((now - activity.last_heartbeat_at).total_seconds()), 75))
            activity.seconds_studied += elapsed
        activity.last_heartbeat_at = now if is_active else None
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Could not save study activity'}), 500

    return jsonify(_study_activity_payload(user_id, study_date, activity.seconds_studied)), 200

@student_bp.route('/update-xp', methods=['POST'])
@jwt_required()
def update_xp():
    user = User.query.get(get_jwt_identity())
    data = request.get_json()
    user.xp += data.get('xp', 0)
    db.session.commit()
    return jsonify({'message': 'XP Updated'}), 200

@student_bp.route('/users', methods=['GET'])
@jwt_required()
def search_students():
    user_id = get_jwt_identity()
    search_term = request.args.get('q', '').strip()
    if len(search_term) < 2:
        return jsonify({'users': []}), 200

    current_user = User.query.get(user_id)
    if not current_user:
        return jsonify({'error': 'User not found'}), 404

    candidates = (
        User.query
        .filter(
            User.id != user_id,
            User.role == 'student',
            User.is_active.is_(True),
            User.full_name.ilike(f'%{search_term}%'),
        )
        .order_by(User.full_name)
        .limit(100)
        .all()
    )

    candidate_ids = [candidate.id for candidate in candidates]
    if not candidate_ids:
        return jsonify({'users': []}), 200

    preferences_by_user = {
        preferences.user_id: preferences
        for preferences in StudentSocialPreferences.query.filter(
            StudentSocialPreferences.user_id.in_(candidate_ids)
        ).all()
    }
    blocked_relations = StudentSocialRelation.query.filter(
        StudentSocialRelation.relation_type == 'block',
        or_(
            (StudentSocialRelation.actor_user_id == user_id)
            & (StudentSocialRelation.target_user_id.in_(candidate_ids)),
            (StudentSocialRelation.target_user_id == user_id)
            & (StudentSocialRelation.actor_user_id.in_(candidate_ids)),
        ),
    ).all()
    blocked_ids = {
        relation.target_user_id if relation.actor_user_id == user_id else relation.actor_user_id
        for relation in blocked_relations
    }

    course_ids = {
        course_id for (course_id,) in db.session.query(CourseEnrollment.course_id)
        .filter_by(user_id=user_id)
        .all()
    }
    classmates = set()
    if course_ids:
        classmates = {
            enrolled_user_id for (enrolled_user_id,) in db.session.query(CourseEnrollment.user_id)
            .filter(
                CourseEnrollment.course_id.in_(course_ids),
                CourseEnrollment.user_id.in_(candidate_ids),
            )
            .all()
        }

    follow_relations = StudentSocialRelation.query.filter(
        StudentSocialRelation.relation_type == 'follow',
        or_(
            (StudentSocialRelation.actor_user_id == user_id)
            & (StudentSocialRelation.target_user_id.in_(candidate_ids)),
            (StudentSocialRelation.target_user_id == user_id)
            & (StudentSocialRelation.actor_user_id.in_(candidate_ids)),
        ),
    ).all()
    follow_by_pair = {
        (relation.actor_user_id, relation.target_user_id): relation
        for relation in follow_relations
    }

    users = []
    current_institution = (current_user.institution or '').strip().casefold()
    for candidate in candidates:
        if candidate.id in blocked_ids:
            continue
        preferences = preferences_by_user.get(candidate.id)
        find_classmates = preferences.find_classmates if preferences else True
        visibility = preferences.profile_visibility if preferences else 'classmates'
        if not find_classmates or visibility == 'private':
            continue
        same_institution = (
            bool(current_institution)
            and (candidate.institution or '').strip().casefold() == current_institution
        )
        if visibility == 'classmates' and not (same_institution or candidate.id in classmates):
            continue

        outgoing = follow_by_pair.get((user_id, candidate.id))
        incoming = follow_by_pair.get((candidate.id, user_id))
        if outgoing:
            relationship_status = 'following' if outgoing.status == 'accepted' else 'request_sent'
        elif incoming:
            relationship_status = 'follows_you' if incoming.status == 'accepted' else 'requested_you'
        else:
            relationship_status = 'none'

        users.append({
            'id': candidate.id,
            'name': candidate.full_name,
            'level': candidate.level or 0,
            'relationshipStatus': relationship_status,
            'canConnect': (
                preferences.allow_connections if preferences else True
            ),
        })
        if len(users) == 20:
            break

    return jsonify({
        'users': users,
    }), 200


@student_bp.route('/social', methods=['GET', 'POST'])
@jwt_required()
def student_social():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    if request.method == 'GET':
        return jsonify(_social_data_for(user_id)), 200

    data = request.get_json(silent=True) or {}
    action_type = data.get('actionType')
    target_user_id = str(data.get('targetUserId') or '').strip()
    supported_actions = {
        'request_connection',
        'accept_request',
        'decline_request',
        'unfollow',
        'remove_follower',
        'add_favorite',
        'remove_favorite',
        'block',
        'unblock',
    }
    if action_type not in supported_actions:
        return jsonify({'error': 'Unsupported social action'}), 400
    if not target_user_id:
        return jsonify({'error': 'A target user is required'}), 400
    if target_user_id == user_id:
        return jsonify({'error': 'You cannot apply this action to your own account'}), 400

    target_user = User.query.filter_by(
        id=target_user_id,
        role='student',
        is_active=True,
    ).first()
    if not target_user:
        return jsonify({'error': 'Student account not found'}), 404

    relation = None
    if action_type == 'request_connection':
        target_preferences = _social_preferences_for(target_user_id)
        if not target_preferences['allowConnections']:
            return jsonify({'error': 'This learner is not accepting connection requests'}), 403
        if _social_accounts_blocked_between(user_id, target_user_id):
            return jsonify({'error': 'This account is unavailable for connection requests'}), 403
        if not _student_is_discoverable_to(user, target_user):
            return jsonify({'error': 'This learner is not discoverable from your account'}), 403
        relation = StudentSocialRelation.query.filter_by(
            actor_user_id=user_id,
            target_user_id=target_user_id,
            relation_type='follow',
        ).first()
        if not relation:
            relation = StudentSocialRelation(
                actor_user_id=user_id,
                target_user_id=target_user_id,
                relation_type='follow',
                status='pending',
            )
            db.session.add(relation)
    elif action_type in {'accept_request', 'decline_request'}:
        preferences = _social_preferences_for(user_id)
        if action_type == 'accept_request' and not preferences['allowConnections']:
            return jsonify({'error': 'Enable connection requests before accepting requests'}), 403
        relation = StudentSocialRelation.query.filter_by(
            actor_user_id=target_user_id,
            target_user_id=user_id,
            relation_type='follow',
            status='pending',
        ).first()
        if not relation:
            return jsonify({'error': 'Connection request not found'}), 404
        if action_type == 'accept_request':
            relation.status = 'accepted'
        else:
            db.session.delete(relation)
    elif action_type == 'unfollow':
        relation = StudentSocialRelation.query.filter_by(
            actor_user_id=user_id,
            target_user_id=target_user_id,
            relation_type='follow',
        ).first()
        if not relation:
            return jsonify({'error': 'Connection not found'}), 404
        db.session.delete(relation)
    elif action_type == 'remove_follower':
        relation = StudentSocialRelation.query.filter_by(
            actor_user_id=target_user_id,
            target_user_id=user_id,
            relation_type='follow',
        ).first()
        if not relation:
            return jsonify({'error': 'Follower not found'}), 404
        db.session.delete(relation)
    elif action_type in {'add_favorite', 'remove_favorite'}:
        if action_type == 'add_favorite' and _social_accounts_blocked_between(user_id, target_user_id):
            return jsonify({'error': 'This account is unavailable'}), 403
        if action_type == 'add_favorite' and not _student_is_discoverable_to(user, target_user):
            return jsonify({'error': 'This learner is not discoverable from your account'}), 403
        relation = StudentSocialRelation.query.filter_by(
            actor_user_id=user_id,
            target_user_id=target_user_id,
            relation_type='favorite',
        ).first()
        if action_type == 'add_favorite' and not relation:
            db.session.add(StudentSocialRelation(
                actor_user_id=user_id,
                target_user_id=target_user_id,
                relation_type='favorite',
                status='accepted',
            ))
        elif action_type == 'remove_favorite':
            if not relation:
                return jsonify({'error': 'Favorite account not found'}), 404
            db.session.delete(relation)
    elif action_type == 'block':
        relation = StudentSocialRelation.query.filter_by(
            actor_user_id=user_id,
            target_user_id=target_user_id,
            relation_type='block',
        ).first()
        if not relation:
            db.session.add(StudentSocialRelation(
                actor_user_id=user_id,
                target_user_id=target_user_id,
                relation_type='block',
                status='accepted',
            ))
        StudentSocialRelation.query.filter(
            StudentSocialRelation.relation_type.in_(['follow', 'favorite']),
            or_(
                (StudentSocialRelation.actor_user_id == user_id)
                & (StudentSocialRelation.target_user_id == target_user_id),
                (StudentSocialRelation.actor_user_id == target_user_id)
                & (StudentSocialRelation.target_user_id == user_id),
            ),
        ).delete(synchronize_session=False)
        UserPin.query.filter_by(user_id=user_id, pinned_user_id=target_user_id).delete(
            synchronize_session=False
        )
    elif action_type == 'unblock':
        relation = StudentSocialRelation.query.filter_by(
            actor_user_id=user_id,
            target_user_id=target_user_id,
            relation_type='block',
        ).first()
        if not relation:
            return jsonify({'error': 'Blocked account not found'}), 404
        db.session.delete(relation)

    try:
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Could not update social connections'}), 500

    return jsonify({
        'social': _social_data_for(user_id),
        'message': 'Social connections updated',
    }), 200

@student_bp.route('/pins', methods=['GET'])
@jwt_required()
def get_pinned_students():
    user_id = get_jwt_identity()
    pins = (
        db.session.query(UserPin, User)
        .join(User, User.id == UserPin.pinned_user_id)
        .filter(UserPin.user_id == user_id)
        .order_by(UserPin.created_at.desc())
        .all()
    )
    pinned_user_ids = [user.id for _, user in pins]
    blocked_ids = set()
    if pinned_user_ids:
        blocked_relations = StudentSocialRelation.query.filter(
            StudentSocialRelation.relation_type == 'block',
            or_(
                (StudentSocialRelation.actor_user_id == user_id)
                & (StudentSocialRelation.target_user_id.in_(pinned_user_ids)),
                (StudentSocialRelation.target_user_id == user_id)
                & (StudentSocialRelation.actor_user_id.in_(pinned_user_ids)),
            ),
        ).all()
        blocked_ids = {
            relation.target_user_id if relation.actor_user_id == user_id else relation.actor_user_id
            for relation in blocked_relations
        }
    return jsonify({
        'pins': [
            {'id': user.id, 'name': user.full_name, 'level': user.level or 0}
            for _, user in pins
            if user.id not in blocked_ids
        ]
    }), 200

@student_bp.route('/pins', methods=['POST'])
@jwt_required()
def pin_student():
    user_id = get_jwt_identity()
    data = request.get_json(silent=True) or {}
    pinned_user_id = str(data.get('user_id') or '').strip()
    if not pinned_user_id:
        return jsonify({'error': 'A user_id is required'}), 400
    if pinned_user_id == user_id:
        return jsonify({'error': 'You cannot pin your own account'}), 400

    pinned_user = User.query.filter_by(
        id=pinned_user_id,
        role='student',
        is_active=True,
    ).first()
    if not pinned_user:
        return jsonify({'error': 'Student account not found'}), 404
    viewer = User.query.get(user_id)
    if not viewer:
        return jsonify({'error': 'User not found'}), 404
    if _social_accounts_blocked_between(user_id, pinned_user_id):
        return jsonify({'error': 'This account is unavailable'}), 403
    if not _student_is_discoverable_to(viewer, pinned_user):
        return jsonify({'error': 'This learner is not discoverable from your account'}), 403

    pin = UserPin.query.filter_by(user_id=user_id, pinned_user_id=pinned_user_id).first()
    if not pin:
        db.session.add(UserPin(user_id=user_id, pinned_user_id=pinned_user_id))
        try:
            db.session.commit()
        except Exception:
            db.session.rollback()
            return jsonify({'error': 'Could not pin this account'}), 500

    return jsonify({
        'user': {'id': pinned_user.id, 'name': pinned_user.full_name, 'level': pinned_user.level or 0}
    }), 200

@student_bp.route('/pins/<string:pinned_user_id>', methods=['DELETE'])
@jwt_required()
def unpin_student(pinned_user_id):
    pin = UserPin.query.filter_by(
        user_id=get_jwt_identity(),
        pinned_user_id=pinned_user_id,
    ).first()
    if not pin:
        return jsonify({'error': 'Pinned account not found'}), 404

    db.session.delete(pin)
    try:
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Could not unpin this account'}), 500
    return jsonify({'message': 'Account unpinned'}), 200

@student_bp.route('/session-history', methods=['GET', 'POST'])
@jwt_required()
def session_history():
    user_id = get_jwt_identity()

    if request.method == 'POST':
        data = request.get_json(silent=True) or {}
        event_type = data.get('event_type')
        room_id = str(data.get('room_id') or '').strip()
        room_name = str(data.get('room_name') or '').strip()
        call_type = data.get('call_type')

        if event_type not in {'room', 'call'}:
            return jsonify({'error': 'event_type must be room or call'}), 400
        if not room_id or not room_name:
            return jsonify({'error': 'room_id and room_name are required'}), 400
        if event_type == 'call' and call_type not in {'audio', 'video'}:
            return jsonify({'error': 'call_type must be audio or video'}), 400

        now = datetime.utcnow()
        try:
            # Close stale open records of this type when a new one starts.
            SessionHistory.query.filter_by(
                user_id=user_id,
                event_type=event_type,
                ended_at=None,
            ).update({SessionHistory.ended_at: now}, synchronize_session=False)
            session = SessionHistory(
                user_id=user_id,
                room_id=room_id,
                room_name=room_name,
                event_type=event_type,
                call_type=call_type if event_type == 'call' else None,
                started_at=now,
            )
            db.session.add(session)
            db.session.commit()
        except Exception:
            db.session.rollback()
            return jsonify({'error': 'Could not start session history tracking'}), 500

        return jsonify({'session': _serialize_session_history(session)}), 201

    sessions = (
        SessionHistory.query
        .filter_by(user_id=user_id)
        .order_by(SessionHistory.started_at.desc())
        .all()
    )
    return jsonify({'sessions': [_serialize_session_history(session) for session in sessions]}), 200

@student_bp.route('/session-history/<string:session_id>', methods=['PUT'])
@jwt_required()
def end_session_history(session_id):
    session = SessionHistory.query.filter_by(
        id=session_id,
        user_id=get_jwt_identity(),
    ).first()
    if not session:
        return jsonify({'error': 'Session history record not found'}), 404

    if session.ended_at is None:
        session.ended_at = datetime.utcnow()
        try:
            db.session.commit()
        except Exception:
            db.session.rollback()
            return jsonify({'error': 'Could not save session end time'}), 500

    return jsonify({'session': _serialize_session_history(session)}), 200

def _serialize_session_history(session):
    return {
        'id': session.id,
        'room_id': session.room_id,
        'room_name': session.room_name,
        'event_type': session.event_type,
        'call_type': session.call_type,
        'started_at': session.started_at.replace(tzinfo=timezone.utc).isoformat(),
        'ended_at': session.ended_at.replace(tzinfo=timezone.utc).isoformat() if session.ended_at else None,
        'duration_seconds': max(
            0,
            int(((session.ended_at or datetime.utcnow()) - session.started_at).total_seconds()),
        ),
    }