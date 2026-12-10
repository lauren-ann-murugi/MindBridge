import os
from datetime import timedelta

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
INSTANCE_DIR = os.path.join(BASE_DIR, 'instance')
SQLITE_DB_PATH = os.path.join(INSTANCE_DIR, 'mindbridge.db')

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'dev-secret-key'
    DEBUG = False
    TESTING = False
    
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=1)
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(days=30)
    CORS_ALLOWED_ORIGINS = ['http://localhost:3000', 'http://localhost:5000']
    PERMANENT_SESSION_LIFETIME = timedelta(days=7)
    SMTP_HOST = os.environ.get('SMTP_HOST')
    SMTP_PORT = int(os.environ.get('SMTP_PORT', '587'))
    SMTP_USERNAME = os.environ.get('SMTP_USERNAME')
    SMTP_PASSWORD = os.environ.get('SMTP_PASSWORD')
    SMTP_FROM_EMAIL = os.environ.get('SMTP_FROM_EMAIL')
    SMTP_USE_SSL = os.environ.get('SMTP_USE_SSL', 'false').lower() in {'1', 'true', 'yes'}
    PAYMENT_MODE = os.environ.get('PAYMENT_MODE', 'test').lower()
    PAYMENT_CLIENT_URL = os.environ.get('PAYMENT_CLIENT_URL', 'http://localhost:3000').rstrip('/')
    STRIPE_SECRET_KEY = os.environ.get('STRIPE_SECRET_KEY')
    STRIPE_WEBHOOK_SECRET = os.environ.get('STRIPE_WEBHOOK_SECRET')
    PAYPAL_CLIENT_ID = os.environ.get('PAYPAL_CLIENT_ID')
    PAYPAL_CLIENT_SECRET = os.environ.get('PAYPAL_CLIENT_SECRET')
    PAYPAL_WEBHOOK_ID = os.environ.get('PAYPAL_WEBHOOK_ID')
    PAYPAL_BIWEEKLY_PLAN_ID = os.environ.get('PAYPAL_BIWEEKLY_PLAN_ID')
    PAYPAL_MONTHLY_PLAN_ID = os.environ.get('PAYPAL_MONTHLY_PLAN_ID')
    PAYPAL_YEARLY_PLAN_ID = os.environ.get('PAYPAL_YEARLY_PLAN_ID')
    MPESA_CONSUMER_KEY = os.environ.get('MPESA_CONSUMER_KEY')
    MPESA_CONSUMER_SECRET = os.environ.get('MPESA_CONSUMER_SECRET')
    MPESA_SHORTCODE = os.environ.get('MPESA_SHORTCODE')
    MPESA_PASSKEY = os.environ.get('MPESA_PASSKEY')
    MPESA_CALLBACK_URL = os.environ.get('MPESA_CALLBACK_URL')

    @property
    def SQLALCHEMY_DATABASE_URI(self):
        """Dynamically source database URL fallback string cleanly"""
        return os.environ.get('DATABASE_URL') or f'sqlite:///{SQLITE_DB_PATH}'

    @property
    def JWT_SECRET_KEY(self):
        return os.environ.get('JWT_SECRET_KEY') or 'your-secret-key-change-in-production'

class DevelopmentConfig(Config):
    DEBUG = True

class ProductionConfig(Config):
    DEBUG = False

class TestingConfig(Config):
    TESTING = True
    
    @property
    def SQLALCHEMY_DATABASE_URI(self):
        return 'sqlite:///:memory:'

config = {
    'development': DevelopmentConfig(),
    'production': ProductionConfig(),
    'testing': TestingConfig(),
    'default': DevelopmentConfig()
}