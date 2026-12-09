import unittest
import json
from datetime import date, datetime, timedelta
from types import SimpleNamespace
from unittest.mock import patch

from werkzeug.security import generate_password_hash

from app import create_app, db
from app.models import (
    Course,
    CourseEnrollment,
    DailyStudyActivity,
    Lesson,
    Progress,
    Quiz,
    QuizQuestion,
    StudentQuizAttempt,
    Unit,
    User,
)


class AITwinTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = create_app('testing')

    def setUp(self):
        with self.app.app_context():
            db.drop_all()
            db.create_all()
        self.client = self.app.test_client()
        with patch.object(User, 'set_password', self.set_test_password):
            response = self.client.post('/api/auth/register', json={
                'email': 'twin@example.test',
                'password': 'StrongPass123',
                'full_name': 'Twin Student',
            })
        self.assertEqual(response.status_code, 201, response.json)
        self.user_id = response.json['user']['id']
        self.headers = {'Authorization': f"Bearer {response.json['access_token']}"}

    @staticmethod
    def set_test_password(user, password):
        user.password_hash = generate_password_hash(password, method='pbkdf2:sha256:1000')

    def test_ai_preferences_persist_and_drive_recommendations(self):
        initial = self.client.get('/api/student/settings', headers=self.headers)
        self.assertEqual(initial.status_code, 200, initial.json)
        self.assertEqual(initial.json['aiTwinName'], 'MindBridge Twin')

        updated = self.client.put('/api/student/settings', json={
            'aiTwinName': 'Study Partner',
            'aiPersonality': 'direct',
            'aiResponseDetail': 'concise',
            'aiTeachingStyle': 'summaries',
            'aiWeakTopics': 'Cell biology',
            'aiLanguage': 'Spanish',
            'aiProgressTracking': False,
        }, headers=self.headers)
        self.assertEqual(updated.status_code, 200, updated.json)

        settings = self.client.get('/api/student/settings', headers=self.headers)
        self.assertEqual(settings.json['aiTwinName'], 'Study Partner')
        self.assertEqual(settings.json['aiWeakTopics'], 'Cell biology')

        recommendation = self.client.post('/api/ai/twin-inference', json={
            'action': 'insight',
        }, headers=self.headers)
        self.assertEqual(recommendation.status_code, 200, recommendation.json)
        self.assertIn('Study Partner', recommendation.json['response'])
        self.assertIn('Siguiente paso', recommendation.json['response'])
        self.assertNotIn('0h', recommendation.json['response'])

    def test_metrics_and_activity_chart_use_recorded_study_time(self):
        today = date.today()
        with self.app.app_context():
            db.session.add_all([
                DailyStudyActivity(
                    user_id=self.user_id,
                    study_date=today - timedelta(days=1),
                    seconds_studied=900,
                ),
                DailyStudyActivity(
                    user_id=self.user_id,
                    study_date=today,
                    seconds_studied=1800,
                ),
            ])
            db.session.commit()

        profile = self.client.get('/api/ai-twin/profile-stats', headers=self.headers)
        self.assertEqual(profile.status_code, 200, profile.json)
        self.assertEqual(profile.json['weeklyStudySeconds'], 2700)
        self.assertEqual(profile.json['activeDaysThisWeek'], 2)
        self.assertEqual(profile.json['currentStreak'], 2)
        self.assertIsNone(profile.json['quizAccuracy'])

        activity = self.client.get('/api/ai-twin/activity-week', headers=self.headers)
        self.assertEqual(activity.status_code, 200, activity.json)
        self.assertEqual(activity.json['studyMinutes'][-2:], [15, 30])
        self.assertEqual(activity.json['dailyTargetMinutes'], 30)

        logs = self.client.get('/api/ai-twin/activity', headers=self.headers)
        self.assertEqual(logs.status_code, 200, logs.json)
        self.assertEqual(len(logs.json), 2)
        self.assertTrue(all('recorded' in item['description'] for item in logs.json))

    def test_invalid_preference_values_and_focus_duration_are_rejected(self):
        invalid_settings = self.client.put('/api/student/settings', json={
            'aiPersonality': [],
        }, headers=self.headers)
        self.assertEqual(invalid_settings.status_code, 400)

        invalid_focus = self.client.post('/api/ai/twin-inference', json={
            'action': 'focus',
            'duration_minutes': 5,
        }, headers=self.headers)
        self.assertEqual(invalid_focus.status_code, 400)

    def test_focus_plan_uses_saved_difficulty_guidance_and_question_format(self):
        saved = self.client.put('/api/student/settings', json={
            'aiTwinName': 'Study Coach',
            'aiPersonality': 'challenging',
            'aiTeachingStyle': 'examples',
            'aiDifficulty': 'advanced',
            'aiAssistanceLevel': 'high',
            'aiWeakTopics': 'Cell biology',
            'aiQuizPreference': 'short-answer',
            'aiLanguage': 'French',
        }, headers=self.headers)
        self.assertEqual(saved.status_code, 200, saved.json)

        advanced = self.client.post('/api/ai/twin-inference', json={
            'action': 'focus',
            'duration_minutes': 30,
        }, headers=self.headers)
        self.assertEqual(advanced.status_code, 200, advanced.json)
        self.assertIn('Study Coach', advanced.json['response'])
        self.assertIn('Cell biology', advanced.json['response'])
        self.assertIn('réponse courte', advanced.json['response'])
        self.assertIn('nouvel exemple', advanced.json['response'])

        saved = self.client.put('/api/student/settings', json={
            'aiDifficulty': 'beginner',
            'aiAssistanceLevel': 'low',
            'aiQuizPreference': 'multiple-choice',
        }, headers=self.headers)
        self.assertEqual(saved.status_code, 200, saved.json)

        beginner = self.client.post('/api/ai/twin-inference', json={
            'action': 'focus',
            'duration_minutes': 30,
        }, headers=self.headers)
        self.assertEqual(beginner.status_code, 200, beginner.json)
        self.assertIn("avant de passer", beginner.json['response'])
        self.assertIn('choix multiples', beginner.json['response'])
        self.assertNotIn('Utilisez le temps restant', beginner.json['response'])

    def test_revision_quiz_generation_uses_saved_ai_preferences(self):
        saved = self.client.put('/api/student/settings', json={
            'aiResponseDetail': 'concise',
            'aiTeachingStyle': 'questions',
            'aiDifficulty': 'advanced',
            'aiAssistanceLevel': 'high',
            'aiQuizPreference': 'short-answer',
            'aiLanguage': 'Spanish',
            'aiWeakTopics': 'Cell biology',
        }, headers=self.headers)
        self.assertEqual(saved.status_code, 200, saved.json)

        with self.app.app_context():
            course = Course(title='Biology')
            db.session.add(course)
            db.session.flush()
            unit = Unit(course_id=course.id, title='Cells')
            db.session.add(unit)
            db.session.flush()
            lesson = Lesson(unit_id=unit.id, title='Cell biology', content='Cell structure and function')
            db.session.add(lesson)
            db.session.flush()
            db.session.add(Progress(user_id=self.user_id, lesson_id=lesson.id, completed=False))
            db.session.commit()

        generated_quiz = {
            'title': 'Biología celular',
            'questions': [
                {
                    'text': f'Question {index + 1}',
                    'type': 'short-answer',
                    'correct_answer': f'Answer {index + 1}',
                }
                for index in range(3)
            ],
        }
        completion = SimpleNamespace(choices=[
            SimpleNamespace(message=SimpleNamespace(content=json.dumps(generated_quiz))),
        ])
        with patch('app.routes.revision.GROQ_API_KEY', 'test-key'), patch(
            'app.routes.revision.groq_client.chat.completions.create',
            return_value=completion,
        ) as generate:
            response = self.client.post('/api/revision/generate-quiz', headers=self.headers)

        self.assertEqual(response.status_code, 201, response.json)
        self.assertEqual(response.json['question_style'], 'short-answer')
        self.assertEqual(response.json['questions_count'], 3)
        prompt = generate.call_args.kwargs['messages'][0]['content']
        self.assertIn('Spanish', prompt)
        self.assertIn('advanced', prompt)
        self.assertIn('Cell biology', generate.call_args.kwargs['messages'][1]['content'])
        self.assertIn('exactly 3', prompt)

        started = self.client.post(
            f"/api/revision/quizzes/{response.json['quiz_id']}/start",
            headers=self.headers,
        )
        self.assertEqual(started.status_code, 200, started.json)
        self.assertEqual(len(started.json['questions']), 3)
        self.assertTrue(all(
            question['answer_type'] == 'short-answer'
            for question in started.json['questions']
        ))

        submitted = self.client.post(
            f"/api/revision/quizzes/{response.json['quiz_id']}/submit",
            headers=self.headers,
            json={
                'client_attempt_id': 'short-answer-attempt',
                'answers': [
                    {'question_id': question['id'], 'answer': f'Answer {index + 1}'}
                    for index, question in enumerate(started.json['questions'])
                ],
            },
        )
        self.assertEqual(submitted.status_code, 201, submitted.json)
        self.assertEqual(submitted.json['score_percent'], 100)

    def test_course_and_quiz_metrics_reflect_recorded_progress(self):
        with self.app.app_context():
            course = Course(title='Biology')
            db.session.add(course)
            db.session.flush()
            unit = Unit(course_id=course.id, title='Cell structure')
            db.session.add(unit)
            db.session.flush()
            completed_lesson = Lesson(unit_id=unit.id, title='Cell membrane')
            in_progress_lesson = Lesson(unit_id=unit.id, title='Organelles')
            db.session.add_all([completed_lesson, in_progress_lesson])
            db.session.flush()
            db.session.add(CourseEnrollment(user_id=self.user_id, course_id=course.id))
            db.session.add_all([
                Progress(
                    user_id=self.user_id,
                    lesson_id=completed_lesson.id,
                    completed=True,
                    completion_percentage=100,
                    completed_at=datetime.utcnow(),
                ),
                Progress(
                    user_id=self.user_id,
                    lesson_id=in_progress_lesson.id,
                    completed=False,
                    completion_percentage=50,
                ),
            ])
            quiz = Quiz(lesson_id=completed_lesson.id, title='Cell Biology Quiz')
            db.session.add(quiz)
            db.session.flush()
            db.session.add(StudentQuizAttempt(
                user_id=self.user_id,
                quiz_id=quiz.id,
                client_attempt_id='attempt-1',
                question_count=4,
                correct_answers=3,
                score_percent=75,
            ))
            db.session.commit()

        course_response = self.client.get('/api/ai-twin/courses', headers=self.headers)
        self.assertEqual(course_response.status_code, 200, course_response.json)
        self.assertEqual(course_response.json[0]['title'], 'Biology')
        self.assertEqual(course_response.json[0]['progress'], 75)
        self.assertEqual(course_response.json[0]['quizAverage'], 75)

        active = self.client.get('/api/ai-twin/courses/active', headers=self.headers)
        self.assertEqual(active.status_code, 200, active.json)
        self.assertEqual(active.json['completedThisWeek'], 1)

        profile = self.client.get('/api/ai-twin/profile-stats', headers=self.headers)
        self.assertEqual(profile.json['quizAccuracy'], 75)
        self.assertEqual(profile.json['completedLessons'], 1)


if __name__ == '__main__':
    unittest.main()
