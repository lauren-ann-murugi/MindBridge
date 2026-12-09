# from flask import jsonify
# from flask_jwt_extended import jwt_required, get_jwt_identity
# from app.models import User, AIConversation, Progress, Flashcard
# from . import ai_twin_bp

# @ai_twin_bp.route('/profile', methods=['GET'])
# @jwt_required()
# def ai_twin_profile():
#     user_id = get_jwt_identity()
#     user = User.query.get(user_id)
#     if not user:
#         return jsonify({'error': 'User not found'}), 404

#     conversations = AIConversation.query.filter_by(user_id=user_id).count()
#     flashcards = Flashcard.query.filter_by(user_id=user_id).count()
#     completed_lessons = Progress.query.filter_by(user_id=user_id, completed=True).count()

#     return jsonify({
#         'user_id': user.id,
#         'full_name': user.full_name,
#         'role': user.role,
#         'ai_conversations': conversations,
#         'flashcards': flashcards,
#         'completed_lessons': completed_lessons,
#         'xp': user.xp,
#     }), 200

# @ai_twin_bp.route('/retention-wave', methods=['GET'])
# @jwt_required()
# def retention_wave():
#     user_id = get_jwt_identity()
#     total = Progress.query.filter_by(user_id=user_id).count()
#     completed = Progress.query.filter_by(user_id=user_id, completed=True).count()
#     retention = int((completed / total) * 100) if total else 0

#     return jsonify({
#         'retention_percent': retention,
#         'completed': completed,
#         'total': total,
#     }), 200

# @ai_twin_bp.route('/mastery-flow', methods=['GET'])
# @jwt_required()
# def mastery_flow():
#     user_id = get_jwt_identity()
#     user = User.query.get(user_id)
#     if not user:
#         return jsonify({'error': 'User not found'}), 404

#     return jsonify({
#         'user_id': user.id,
#         'level': user.level,
#         'xp': user.xp,
#         'mastery_stage': 'Developing' if user.level < 5 else 'Advanced',
#         'goals': [
#             'Increase review frequency',
#             'Complete weak-topic lessons',
#             'Practice flashcards daily'
#         ]
#     }), 200





# app/routes/ai_twin.py

from flask import jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity, verify_jwt_in_request
from app.models import (
    AITwinPreferences,
    Course,
    CourseEnrollment,
    DailyStudyActivity,
    Lesson,
    Progress,
    Quiz,
    StudentBattleResult,
    StudentLearningPreferences,
    StudentQuizAttempt,
    Unit,
    User,
)
from sqlalchemy import desc
from datetime import date, datetime, timedelta
from . import ai_twin_bp
from app.models.ai_twin_preferences import AI_TWIN_DEFAULTS


_TWIN_COPY = {
    'English': {
        'voice': {
            'friendly': "Let's make your next study block count.",
            'direct': 'Here is a practical next step.',
            'patient': "We'll build this one step at a time.",
            'challenging': 'Take on a focused challenge next.',
        },
        'no_quiz': 'No completed quiz attempts are recorded yet, so quiz accuracy is not available.',
        'quiz_stats': '{accuracy}% quiz accuracy across {attempts} recorded attempts.',
        'study_stats': '{hours}h {minutes}m of portal activity across {days} active days in the last 7 days.',
        'lesson_stats': '{completed} lessons completed ({tracked} lessons have recorded progress).',
        'progress_off': 'Progress metrics are excluded from this recommendation, as requested.',
        'personalization_off': 'Study-history personalization is off; this uses general guidance only.',
        'next_step': 'Next step: {teaching}',
        'focus_intro': 'Focus plan · {duration} minutes',
        'focus_recall': 'Start with {minutes} minutes of recall about {topic}.',
        'focus_practice': 'Use the remaining time to {teaching}',
        'focus_finish': 'Finish by checking your understanding and noting what needs another review.',
        'challenge': 'For an extra challenge, apply the idea to a new example.',
        'foundation': 'Start with the core idea before moving to a harder example.',
        'adaptive': 'If this feels easy, try a more challenging application.',
        'quiz_format': {
            'mixed': 'mixed',
            'multiple-choice': 'multiple-choice',
            'short-answer': 'short-answer',
        },
        'teaching': {
            'examples': 'work through one example about {topic}, then solve a similar question without notes.',
            'step-by-step': 'review one idea about {topic}, explain it in your own words, then test yourself.',
            'questions': 'ask yourself what you remember about {topic}, what is unclear, and how you would apply it.',
            'summaries': 'review {topic}, then write a short summary from memory and check it against your notes.',
        },
        'quiz_prompt': 'Finish with one {format} practice question.',
    },
    'French': {
        'voice': {
            'friendly': 'Faisons de votre prochaine séance un moment utile.',
            'direct': 'Voici une prochaine étape concrète.',
            'patient': 'Avançons étape par étape.',
            'challenging': 'Relevez un défi ciblé ensuite.',
        },
        'no_quiz': "Aucune tentative de quiz n'est encore enregistrée; le taux de réussite n'est pas disponible.",
        'quiz_stats': '{accuracy}% de bonnes réponses sur {attempts} tentatives enregistrées.',
        'study_stats': '{hours} h {minutes} min de présence sur le portail pendant {days} jours actifs sur les 7 derniers jours.',
        'lesson_stats': '{completed} leçons terminées ({tracked} leçons ont une progression enregistrée).',
        'progress_off': 'Les indicateurs de progression sont exclus de cette recommandation, conformément à vos préférences.',
        'personalization_off': "La personnalisation selon l'historique est désactivée; seuls des conseils généraux sont utilisés.",
        'next_step': 'Prochaine étape : {teaching}',
        'focus_intro': 'Plan de travail · {duration} minutes',
        'focus_recall': 'Commencez par {minutes} minutes de rappel sur {topic}.',
        'focus_practice': 'Utilisez le temps restant pour {teaching}',
        'focus_finish': 'Terminez en vérifiant votre compréhension et en notant les points à revoir.',
        'challenge': 'Pour aller plus loin, appliquez cette idée à un nouvel exemple.',
        'foundation': "Commencez par l'idée essentielle avant de passer à un exemple plus difficile.",
        'adaptive': 'Si cela vous semble facile, essayez une application plus exigeante.',
        'quiz_format': {
            'mixed': 'questions variées',
            'multiple-choice': 'questions à choix multiples',
            'short-answer': 'questions à réponse courte',
        },
        'teaching': {
            'examples': 'étudiez un exemple sur {topic}, puis résolvez une question similaire sans notes.',
            'step-by-step': 'revoyez une idée sur {topic}, expliquez-la avec vos mots, puis testez-vous.',
            'questions': 'demandez-vous ce que vous retenez sur {topic}, ce qui reste flou et comment l’appliquer.',
            'summaries': 'revoyez {topic}, rédigez un bref résumé de mémoire, puis comparez-le à vos notes.',
        },
        'quiz_prompt': 'Terminez par une question de pratique : {format}.',
    },
    'Spanish': {
        'voice': {
            'friendly': 'Hagamos que tu próxima sesión de estudio valga la pena.',
            'direct': 'Este es un siguiente paso práctico.',
            'patient': 'Avancemos paso a paso.',
            'challenging': 'Elige un reto concreto para continuar.',
        },
        'no_quiz': 'Aún no hay intentos de cuestionario registrados, así que no se muestra una precisión.',
        'quiz_stats': '{accuracy}% de aciertos en {attempts} intentos registrados.',
        'study_stats': '{hours} h {minutes} min de actividad en el portal durante {days} días de los últimos 7.',
        'lesson_stats': '{completed} lecciones completadas ({tracked} tienen progreso registrado).',
        'progress_off': 'Las métricas de progreso se excluyen de esta recomendación, tal como elegiste.',
        'personalization_off': 'La personalización basada en el historial está desactivada; se usan consejos generales.',
        'next_step': 'Siguiente paso: {teaching}',
        'focus_intro': 'Plan de estudio · {duration} minutos',
        'focus_recall': 'Empieza con {minutes} minutos para recordar lo que sabes sobre {topic}.',
        'focus_practice': 'Usa el tiempo restante para {teaching}',
        'focus_finish': 'Termina comprobando lo aprendido y anotando qué debes repasar.',
        'challenge': 'Para un reto adicional, aplica la idea a un ejemplo nuevo.',
        'foundation': 'Empieza con la idea principal antes de pasar a un ejemplo más difícil.',
        'adaptive': 'Si te resulta fácil, prueba una aplicación más exigente.',
        'quiz_format': {
            'mixed': 'preguntas variadas',
            'multiple-choice': 'preguntas de opción múltiple',
            'short-answer': 'preguntas de respuesta breve',
        },
        'teaching': {
            'examples': 'resuelve un ejemplo sobre {topic} y después otro similar sin consultar tus notas.',
            'step-by-step': 'repasa una idea sobre {topic}, explícala con tus palabras y luego ponte a prueba.',
            'questions': 'pregúntate qué recuerdas de {topic}, qué no está claro y cómo lo aplicarías.',
            'summaries': 'repasa {topic}, escribe un breve resumen de memoria y compáralo con tus notas.',
        },
        'quiz_prompt': 'Termina con una pregunta de práctica: {format}.',
    },
    'Swahili': {
        'voice': {
            'friendly': 'Tufanye kipindi chako kijacho cha kujifunza kiwe na manufaa.',
            'direct': 'Hii ndiyo hatua inayofuata.',
            'patient': 'Tutaendelea hatua kwa hatua.',
            'challenging': 'Chagua changamoto mahususi inayofuata.',
        },
        'no_quiz': 'Bado hakuna jaribio la chemsha bongo lililorekodiwa; usahihi hauwezi kuonyeshwa.',
        'quiz_stats': 'Usahihi wa {accuracy}% katika majaribio {attempts} yaliyorekodiwa.',
        'study_stats': 'Muda wa matumizi ya tovuti: saa {hours} dakika {minutes} katika siku {days} kati ya siku 7 zilizopita.',
        'lesson_stats': 'Masomo {completed} yamekamilika ({tracked} yana maendeleo yaliyorekodiwa).',
        'progress_off': 'Vipimo vya maendeleo havitumiki katika pendekezo hili, kama ulivyochagua.',
        'personalization_off': 'Ubinafsishaji kwa historia ya masomo umezimwa; mwongozo wa jumla pekee unatumika.',
        'next_step': 'Hatua inayofuata: {teaching}',
        'focus_intro': 'Mpango wa kujifunza · dakika {duration}',
        'focus_recall': 'Anza kwa dakika {minutes} za kukumbuka unachojua kuhusu {topic}.',
        'focus_practice': 'Tumia muda uliobaki kufanya hivi: {teaching}',
        'focus_finish': 'Malizia kwa kujipima na kuandika mambo ya kupitia tena.',
        'challenge': 'Kwa changamoto zaidi, tumia wazo hili katika mfano mpya.',
        'foundation': 'Anza na wazo kuu kabla ya kujaribu mfano mgumu zaidi.',
        'adaptive': 'Ikiwa hili ni rahisi, jaribu matumizi yenye changamoto zaidi.',
        'quiz_format': {
            'mixed': 'maswali mchanganyiko',
            'multiple-choice': 'maswali ya kuchagua jibu',
            'short-answer': 'maswali ya majibu mafupi',
        },
        'teaching': {
            'examples': 'fanya mfano mmoja kuhusu {topic}, kisha jibu swali linalofanana bila kuangalia dondoo.',
            'step-by-step': 'pitia wazo moja kuhusu {topic}, lieleze kwa maneno yako, kisha jipime.',
            'questions': 'jiulize unakumbuka nini kuhusu {topic}, nini hakiko wazi, na ungetumiaje ujuzi huo.',
            'summaries': 'pitia {topic}, andika muhtasari mfupi bila dondoo, kisha uulinganishe na dondoo zako.',
        },
        'quiz_prompt': 'Malizia kwa swali moja la mazoezi: {format}.',
    },
}


def _twin_preferences_for(user_id):
    preferences = AITwinPreferences.query.get(user_id)
    return preferences.to_dict() if preferences else AI_TWIN_DEFAULTS.copy()


def _study_streak(dates):
    date_set = set(dates)
    today = date.today()
    cursor = today if today in date_set else today - timedelta(days=1)
    streak = 0
    while cursor in date_set:
        streak += 1
        cursor -= timedelta(days=1)
    return streak


def _study_snapshot(user_id):
    today = date.today()
    week_start = today - timedelta(days=6)
    activities = DailyStudyActivity.query.filter(
        DailyStudyActivity.user_id == user_id,
        DailyStudyActivity.study_date >= week_start,
        DailyStudyActivity.study_date <= today,
    ).all()
    all_study_dates = [
        activity.study_date
        for activity in DailyStudyActivity.query.filter(
            DailyStudyActivity.user_id == user_id,
            DailyStudyActivity.seconds_studied > 0,
        ).all()
    ]
    attempts = StudentQuizAttempt.query.filter_by(user_id=user_id).all()
    progress = Progress.query.filter_by(user_id=user_id).all()
    questions = sum(attempt.question_count for attempt in attempts)
    correct = sum(attempt.correct_answers for attempt in attempts)

    return {
        'weeklyStudySeconds': sum(activity.seconds_studied for activity in activities),
        'activeDaysThisWeek': sum(activity.seconds_studied > 0 for activity in activities),
        'currentStreak': _study_streak(all_study_dates),
        'quizAccuracy': round(correct / questions * 100) if questions else None,
        'quizAttempts': len(attempts),
        'completedLessons': sum(bool(record.completed) for record in progress),
        'trackedLessons': len(progress),
    }


def _course_progress(user_id, course_id):
    total_lessons = Lesson.query.join(Unit, Lesson.unit_id == Unit.id).filter(
        Unit.course_id == course_id,
    ).count()
    records = (
        Progress.query
        .join(Lesson, Progress.lesson_id == Lesson.id)
        .join(Unit, Lesson.unit_id == Unit.id)
        .filter(Progress.user_id == user_id, Unit.course_id == course_id)
        .all()
    )
    progress_by_lesson = {record.lesson_id: record for record in records}
    completed = sum(bool(record.completed) for record in progress_by_lesson.values())
    progress_points = sum(
        100 if record.completed else min(100, max(0, record.completion_percentage or 0))
        for record in progress_by_lesson.values()
    )
    week_ago = datetime.utcnow() - timedelta(days=7)
    completed_this_week = sum(
        bool(record.completed)
        and (record.completed_at or record.updated_at or datetime.min) >= week_ago
        for record in records
    )
    return {
        'totalLessons': total_lessons,
        'completedLessons': completed,
        'completedThisWeek': completed_this_week,
        'completionPercentage': round(progress_points / total_lessons) if total_lessons else 0,
    }

# =====================================================================
# 1. DYNAMIC COGNITIVE INFERENCE ENDPOINT
# =====================================================================
@ai_twin_bp.route('/ai/twin-inference', methods=['POST', 'OPTIONS'])
def handle_twin_inference():
    if request.method == 'OPTIONS':
        return jsonify({"message": "Preflight OK"}), 200

    try:
        verify_jwt_in_request()
        user_id = get_jwt_identity()
    except Exception:
        return jsonify({'error': 'Unauthorized pipeline session key'}), 401

    data = request.get_json(silent=True) or {}
    if not isinstance(data, dict):
        return jsonify({'error': 'A valid action is required'}), 400

    try:
        preferences = _twin_preferences_for(user_id)
        snapshot = _study_snapshot(user_id)
        action = data.get('action', 'insight')
        if not isinstance(action, str) or action not in {'insight', 'focus'}:
            return jsonify({'error': 'Action must be insight or focus'}), 400

        personalization = preferences['aiPersonalization']
        progress_tracking = preferences['aiProgressTracking']
        duration = data.get('duration_minutes', 45)
        if action == 'focus' and (
            isinstance(duration, bool)
            or not isinstance(duration, int)
            or not 10 <= duration <= 180
        ):
            return jsonify({'error': 'Focus duration must be between 10 and 180 minutes'}), 400

        requested_topic = data.get('topic')
        if requested_topic is not None and (
            not isinstance(requested_topic, str) or len(requested_topic) > 160
        ):
            return jsonify({'error': 'Focus topic must be text with 160 characters or fewer'}), 400

        manual_topics = [
            topic.strip()
            for topic in preferences['aiWeakTopics'].split(',')
            if topic.strip()
        ] if personalization else []
        preferred_subjects = [
            subject.strip()
            for subject in preferences['aiPreferredSubjects'].split(',')
            if subject.strip()
        ] if personalization else []
        priority_topic = (
            requested_topic.strip()
            if personalization and isinstance(requested_topic, str) and requested_topic.strip()
            else (manual_topics or preferred_subjects or ['your next lesson'])[0]
        )
        copy = _TWIN_COPY.get(preferences['aiLanguage'], _TWIN_COPY['English'])
        voice = copy['voice'][preferences['aiPersonality']]
        teaching = copy['teaching'][preferences['aiTeachingStyle']].format(topic=priority_topic)
        detail = preferences['aiResponseDetail']
        if preferences['aiDifficulty'] == 'beginner':
            difficulty_guidance = copy['foundation']
        elif preferences['aiDifficulty'] == 'advanced':
            difficulty_guidance = copy['challenge']
        elif (
            personalization
            and progress_tracking
            and snapshot['quizAccuracy'] is not None
            and snapshot['quizAccuracy'] < 65
        ):
            difficulty_guidance = copy['foundation']
        elif (
            personalization
            and progress_tracking
            and snapshot['quizAccuracy'] is not None
            and snapshot['quizAccuracy'] >= 85
        ):
            difficulty_guidance = copy['challenge']
        else:
            difficulty_guidance = copy['adaptive']
        sections = [f"{preferences['aiTwinName']}: {voice}"]

        if progress_tracking:
            if snapshot['quizAccuracy'] is None:
                sections.append(copy['no_quiz'])
            else:
                sections.append(
                    copy['quiz_stats'].format(
                        accuracy=snapshot['quizAccuracy'],
                        attempts=snapshot['quizAttempts'],
                    )
                )
            sections.append(
                copy['study_stats'].format(
                    hours=snapshot['weeklyStudySeconds'] // 3600,
                    minutes=(snapshot['weeklyStudySeconds'] % 3600) // 60,
                    days=snapshot['activeDaysThisWeek'],
                )
            )
            sections.append(
                copy['lesson_stats'].format(
                    completed=snapshot['completedLessons'],
                    tracked=snapshot['trackedLessons'],
                )
            )
        else:
            sections.append(copy['progress_off'])

        if not personalization:
            sections.append(copy['personalization_off'])

        if action == 'focus':
            recall_minutes = max(5, duration // 5)
            sections.append(copy['focus_intro'].format(duration=duration))
            sections.append(copy['focus_recall'].format(minutes=recall_minutes, topic=priority_topic))
            if preferences['aiAssistanceLevel'] == 'low':
                sections.append(copy['next_step'].format(teaching=teaching))
            else:
                sections.append(copy['focus_practice'].format(teaching=teaching))
                sections.append(copy['focus_finish'])
            sections.append(copy['quiz_prompt'].format(
                format=copy['quiz_format'][preferences['aiQuizPreference']],
            ))
        else:
            sections.append(copy['next_step'].format(teaching=teaching))
            if preferences['aiAssistanceLevel'] == 'balanced':
                sections.append(copy['focus_finish'])
            elif preferences['aiAssistanceLevel'] == 'high':
                sections.append(copy['focus_practice'].format(teaching=teaching))

        sections.append(difficulty_guidance)

        if detail == 'concise':
            recommendation = (
                f"{copy['focus_intro'].format(duration=duration)}\n"
                f"{copy['focus_practice' if preferences['aiAssistanceLevel'] != 'low' else 'next_step'].format(teaching=teaching)}"
                if action == 'focus'
                else copy['next_step'].format(teaching=teaching)
            )
            sections = [sections[0], recommendation, difficulty_guidance]
        elif detail == 'detailed' or preferences['aiAssistanceLevel'] == 'high':
            if action != 'focus':
                sections.append(copy['quiz_prompt'].format(
                    format=copy['quiz_format'][preferences['aiQuizPreference']],
                ))

        return jsonify({
            'response': '\n\n'.join(sections),
            'action': action,
            'source': 'account preferences and recorded study activity',
        }), 200

    except Exception as e:
        print(f'AI Twin recommendation failed: {e}')
        return jsonify({'error': 'Could not generate an AI Twin recommendation'}), 500


# =====================================================================
# 2. LIVE DATA REFRESH ENDPOINT
# =====================================================================
@ai_twin_bp.route('/ai-twin/sync', methods=['POST', 'OPTIONS'])
def sync_twin_now():
    if request.method == 'OPTIONS':
        return jsonify({"message": "Preflight OK"}), 200

    try:
        verify_jwt_in_request()
        user_id = get_jwt_identity()
    except Exception:
        return jsonify({'error': 'Missing or corrupted sync authorization token'}), 401

    try:
        return jsonify({
            'status': 'refreshed',
            'timestamp': datetime.utcnow().isoformat(),
            'study': _study_snapshot(user_id),
        }), 200
    except Exception as e:
        print(f'AI Twin data refresh failed: {e}')
        return jsonify({'error': 'Could not refresh AI Twin data'}), 500


# =====================================================================
# 3. DASHBOARD METRICS HYDRATION ENDPOINTS
# =====================================================================

@ai_twin_bp.route('/ai-twin/profile-stats', methods=['GET'])
@jwt_required()
def get_profile_stats():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    snapshot = _study_snapshot(user_id)
    learning_preferences = StudentLearningPreferences.query.get(user_id)
    enrollments = CourseEnrollment.query.filter_by(user_id=user_id).all()
    enrolled_course_names = [
        course.title
        for enrollment in enrollments
        if (course := Course.query.get(enrollment.course_id))
    ]

    return jsonify({
        'quizAccuracy': snapshot['quizAccuracy'],
        'quizAttempts': snapshot['quizAttempts'],
        'completedLessons': snapshot['completedLessons'],
        'trackedLessons': snapshot['trackedLessons'],
        'currentStreak': snapshot['currentStreak'],
        'activeDaysThisWeek': snapshot['activeDaysThisWeek'],
        'weeklyStudySeconds': snapshot['weeklyStudySeconds'],
        'courseOfStudy': user.major or '',
        'enrolledCourses': enrolled_course_names,
        'preferredCourses': learning_preferences.preferred_courses if learning_preferences else '',
        'preferences': _twin_preferences_for(user_id),
    }), 200


@ai_twin_bp.route('/ai-twin/courses', methods=['GET'])
@jwt_required()
def get_student_courses():
    user_id = get_jwt_identity()

    enrollments = CourseEnrollment.query.filter_by(user_id=user_id).order_by(
        CourseEnrollment.enrolled_at.desc(),
    ).all()
    courses_payload = []
    for enc in enrollments:
        course = Course.query.get(enc.course_id)
        if not course:
            continue

        progress = _course_progress(user_id, course.id)
        attempts = (
            StudentQuizAttempt.query
            .join(Quiz, StudentQuizAttempt.quiz_id == Quiz.id)
            .join(Lesson, Quiz.lesson_id == Lesson.id)
            .join(Unit, Lesson.unit_id == Unit.id)
            .filter(StudentQuizAttempt.user_id == user_id, Unit.course_id == course.id)
            .all()
        )
        question_count = sum(attempt.question_count for attempt in attempts)
        correct_count = sum(attempt.correct_answers for attempt in attempts)
        courses_payload.append({
            'id': course.id,
            'title': course.title,
            'topic': course.title,
            'quizAverage': round(correct_count / question_count * 100) if question_count else None,
            'progress': progress['completionPercentage'],
            'lessonsCompleted': progress['completedLessons'],
            'totalLessons': progress['totalLessons'],
            'lessonsThisWeek': progress['completedThisWeek'],
        })

    return jsonify(courses_payload), 200


@ai_twin_bp.route('/ai-twin/activity-week', methods=['GET'])
@jwt_required()
def get_retention_logs():
    user_id = get_jwt_identity()
    today = date.today()
    week_start = today - timedelta(days=6)
    activities = {
        activity.study_date: activity.seconds_studied
        for activity in DailyStudyActivity.query.filter(
            DailyStudyActivity.user_id == user_id,
            DailyStudyActivity.study_date >= week_start,
            DailyStudyActivity.study_date <= today,
        ).all()
    }
    preferences = StudentLearningPreferences.query.get(user_id)
    target_minutes = preferences.daily_study_target if preferences else 30

    return jsonify({
        'days': [(week_start + timedelta(days=index)).strftime('%a') for index in range(7)],
        'studyMinutes': [
            round(activities.get(week_start + timedelta(days=index), 0) / 60)
            for index in range(7)
        ],
        'dailyTargetMinutes': target_minutes,
    }), 200


@ai_twin_bp.route('/ai-twin/courses/active', methods=['GET'])
@jwt_required()
def get_active_mastery():
    user_id = get_jwt_identity()
    latest_enrollment = CourseEnrollment.query.filter_by(user_id=user_id).order_by(
        CourseEnrollment.enrolled_at.desc(),
    ).first()
    course = Course.query.get(latest_enrollment.course_id) if latest_enrollment else None

    if not course:
        return jsonify({
            'courseName': None,
            'hasCourse': False,
            'completionPercentage': 0,
            'completedLessons': 0,
            'totalLessons': 0,
            'lessonsThisWeek': 0,
        }), 200

    progress = _course_progress(user_id, course.id)
    return jsonify({
        'courseName': course.title,
        'hasCourse': True,
        **progress,
    }), 200


@ai_twin_bp.route('/ai-twin/activity', methods=['GET'])
@jwt_required()
def get_aggregated_timeline():
    user_id = get_jwt_identity()
    logs = []
    for activity in DailyStudyActivity.query.filter(
        DailyStudyActivity.user_id == user_id,
        DailyStudyActivity.seconds_studied > 0,
    ).order_by(DailyStudyActivity.study_date.desc()).limit(7).all():
        logs.append({
            'id': f'study-{activity.study_date.isoformat()}',
            'icon': '📚',
            'category': 'Study time',
            'timestamp': datetime.combine(activity.study_date, datetime.min.time()).isoformat(),
            'description': f'{activity.seconds_studied // 60} minutes of portal activity were recorded.',
        })

    for attempt in StudentQuizAttempt.query.filter_by(user_id=user_id).order_by(
        StudentQuizAttempt.completed_at.desc(),
    ).limit(7).all():
        quiz = Quiz.query.get(attempt.quiz_id)
        title = quiz.title if quiz else 'Quiz'
        logs.append({
            'id': f'quiz-{attempt.id}',
            'icon': '✓',
            'category': 'Quiz',
            'timestamp': attempt.completed_at.isoformat(),
            'description': (
                f'{title}: {attempt.score_percent:g}% '
                f'({attempt.correct_answers}/{attempt.question_count} correct).'
            ),
        })

    recent_completions = Progress.query.filter_by(
        user_id=user_id,
        completed=True,
    ).order_by(desc(Progress.completed_at), desc(Progress.updated_at)).limit(7).all()
    for progress in recent_completions:
        lesson = Lesson.query.get(progress.lesson_id)
        completed_at = progress.completed_at or progress.updated_at
        if lesson and completed_at:
            logs.append({
                'id': f'lesson-{progress.id}',
                'icon': '✓',
                'category': 'Lesson',
                'timestamp': completed_at.isoformat(),
                'description': f'Completed lesson: {lesson.title}.',
            })

    for result in StudentBattleResult.query.filter_by(user_id=user_id).order_by(
        StudentBattleResult.completed_at.desc(),
    ).limit(5).all():
        logs.append({
            'id': f'battle-{result.id}',
            'icon': '⚔️',
            'category': 'Study battle',
            'timestamp': result.completed_at.isoformat(),
            'description': (
                f'{result.battle_name}: {result.correct_answers}/{result.questions_answered} '
                f'correct answers ({result.outcome}).'
            ),
        })

    logs.sort(key=lambda entry: entry['timestamp'], reverse=True)
    return jsonify(logs), 200


@ai_twin_bp.route('/ai-twin/achievements', methods=['GET'])
@jwt_required()
def get_achievement_vault():
    user_id = get_jwt_identity()

    completed_lessons = Progress.query.filter_by(user_id=user_id, completed=True).count()
    total_study_seconds = sum(
        activity.seconds_studied
        for activity in DailyStudyActivity.query.filter_by(user_id=user_id).all()
    )
    study_dates = [
        activity.study_date
        for activity in DailyStudyActivity.query.filter(
            DailyStudyActivity.user_id == user_id,
            DailyStudyActivity.seconds_studied > 0,
        ).all()
    ]
    quiz_count = StudentQuizAttempt.query.filter_by(user_id=user_id).count()
    battle_count = StudentBattleResult.query.filter_by(user_id=user_id).count()
    course_completed = any(
        (progress := _course_progress(user_id, enrollment.course_id))['totalLessons'] > 0
        and progress['completedLessons'] == progress['totalLessons']
        for enrollment in CourseEnrollment.query.filter_by(user_id=user_id).all()
    )

    verified_trophies = [
        {'id': 'first-lesson', 'icon': '📘', 'name': 'First lesson', 'description': 'Complete your first course lesson.', 'achieved': completed_lessons >= 1},
        {'id': 'first-hour', 'icon': '⏱️', 'name': 'First active hour', 'description': 'Record one hour while the student portal is visible.', 'achieved': total_study_seconds >= 3600},
        {'id': 'first-quiz', 'icon': '✓', 'name': 'First quiz', 'description': 'Submit a quiz attempt.', 'achieved': quiz_count >= 1},
        {'id': 'week-streak', 'icon': '🔥', 'name': 'Seven-day streak', 'description': 'Study on seven consecutive days.', 'achieved': _study_streak(study_dates) >= 7},
        {'id': 'course-complete', 'icon': '🏆', 'name': 'Course completed', 'description': 'Complete all lessons in an enrolled course.', 'achieved': course_completed},
        {'id': 'first-battle', 'icon': '⚔️', 'name': 'First study battle', 'description': 'Complete a recorded study battle.', 'achieved': battle_count >= 1},
    ]
    return jsonify(verified_trophies), 200