import hashlib
import hmac
import re
import secrets
from datetime import datetime, timedelta, timezone
from email.utils import parseaddr
from urllib.parse import quote

from flask import current_app, request, jsonify
from flask_jwt_extended import decode_token, get_jwt, jwt_required, get_jwt_identity
from flask_jwt_extended.exceptions import JWTExtendedException
from app import db
from app.models import (
    AccountSecurity,
    EmailVerification,
    LoginChallenge,
    LoginSession,
    PasswordResetChallenge,
    RevokedToken,
    StudentCourse,
    StudentCourseCollection,
    TeamRoom,
    User,
)
from app.security import (
    account_security_for,
    create_login_session,
    generate_totp_secret,
    iso_utc,
    issue_session_tokens,
    mask_email,
    send_security_email,
    smtp_is_configured,
    verify_totp,
)
from sqlalchemy.exc import SQLAlchemyError
from . import auth_bp  # Direct relative import from localized package container


def _describe_device(user_agent):
    value = (user_agent or '').lower()
    if 'edg/' in value:
        browser = 'Microsoft Edge'
    elif 'firefox/' in value:
        browser = 'Firefox'
    elif 'chrome/' in value or 'crios/' in value:
        browser = 'Chrome'
    elif 'safari/' in value:
        browser = 'Safari'
    else:
        browser = 'Browser'

    if 'ipad' in value:
        platform = 'iPad'
    elif 'iphone' in value:
        platform = 'iPhone'
    elif 'android' in value:
        platform = 'Android'
    elif 'windows' in value:
        platform = 'Windows'
    elif 'mac os' in value or 'macintosh' in value:
        platform = 'macOS'
    elif 'linux' in value:
        platform = 'Linux'
    else:
        platform = 'device'
    return f'{browser} on {platform}'


def _send_login_alert(user, security, login_session):
    if not security.login_alerts_enabled:
        return None
    try:
        send_security_email(
            security.recovery_email,
            'New sign-in to your MindBridge account',
            (
                f'Hello {user.full_name},\n\n'
                'A new sign-in to your MindBridge account was just completed.\n'
                f'Device: {_describe_device(login_session.user_agent)}\n'
                f'Time (UTC): {iso_utc(login_session.created_at)}\n\n'
                'If this was not you, sign in from a trusted device, change your password, '
                'and sign out other devices.'
            ),
        )
    except Exception:
        current_app.logger.exception('Could not send a new-login alert for user %s', user.id)
        return 'Your account was signed in, but the security alert email could not be sent.'
    return None


def _finish_login(user, security):
    login_session = create_login_session(user, security, request.user_agent.string)
    login_time = datetime.utcnow()
    if user.last_login is None:
        user.level = user.level if user.level is not None else 0
    elif user.last_login.date() < login_time.date():
        user.level = (user.level or 0) + 1
    user.last_login = login_time
    db.session.commit()
    warning = _send_login_alert(user, security, login_session)
    return {
        **issue_session_tokens(user, security, login_session),
        'user': user.to_dict(),
        **({'security_notice': warning} if warning else {}),
    }


@auth_bp.route('/register', methods=['POST'])
def register():
    try:
        data = request.get_json()
                
        if not all(k in data for k in ['email', 'password', 'full_name']):
            return jsonify({'error': 'Missing required fields'}), 400
                
        if User.query.filter_by(email=data['email']).first():
            return jsonify({'error': 'Email already registered'}), 409
                
        user = User(
            email=data['email'],
            full_name=data['full_name'],
            institution=data.get('institution'),
            major=data.get('major') or data.get('course') or data.get('courseOfStudy') or data.get('preferredCourses'),
            academic_level=data.get('academic_level'),
            role='student'
        )
        user.set_password(data['password'])
                
        db.session.add(user)
        db.session.flush()
        db.session.add(StudentCourseCollection(user_id=user.id))
        major = user.major.strip() if user.major else ''
        if major:
            db.session.add(StudentCourse(user_id=user.id, name=major, units=[]))
        db.session.commit()
                
        # Optional: Generate automated access token right at user birth event
        security = account_security_for(user.id)
        token_data = _finish_login(user, security)

        return jsonify({
            'message': 'Registration successful',
            **token_data,
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
                
        if not data.get('email') or not data.get('password'):
            return jsonify({'error': 'Email and password required'}), 400
                
        user = User.query.filter_by(email=data['email']).first()
        if not user or not user.check_password(data['password']):
            return jsonify({'error': 'Invalid credentials'}), 401
                
        if not user.is_active:
            return jsonify({'error': 'Account is inactive'}), 403
                
        security = account_security_for(user.id)
        if security.totp_secret:
            challenge_id = secrets.token_urlsafe(32)
            db.session.add(LoginChallenge(
                id=challenge_id,
                user_id=user.id,
                expires_at=datetime.utcnow() + timedelta(minutes=5),
            ))
            db.session.commit()
            return jsonify({
                'mfa_required': True,
                'challenge_id': challenge_id,
                'message': 'Enter the current code from your authenticator app.',
            }), 200

        token_data = _finish_login(user, security)
        return jsonify({
            'message': 'Login successful',
            **token_data,
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
                
        if not user:
            return jsonify({'error': 'User not found'}), 404
                
        return jsonify(user.to_dict()), 200
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@auth_bp.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh_access_token():
    user = User.query.get(get_jwt_identity())
    if not user or not user.is_active:
        return jsonify({'error': 'Account is unavailable'}), 401

    security = account_security_for(user.id)
    claims = get_jwt()
    session_id = claims.get('session_id')
    login_session = LoginSession.query.filter_by(
        id=session_id,
        user_id=user.id,
        revoked_at=None,
    ).first() if session_id else None
    if login_session is None:
        login_session = create_login_session(user, security, request.user_agent.string)
    login_session.last_seen_at = datetime.utcnow()
    db.session.commit()

    return jsonify({
        'access_token': issue_session_tokens(user, security, login_session)['access_token']
    }), 200

@auth_bp.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    access_claims = get_jwt()
    tokens_to_revoke = [access_claims]
    refresh_token = (request.get_json(silent=True) or {}).get('refresh_token')
    if refresh_token and not isinstance(refresh_token, str):
        current_app.logger.warning('Ignoring non-string refresh token in logout request')
    elif refresh_token:
        try:
            refresh_claims = decode_token(refresh_token, allow_expired=True)
            if (
                refresh_claims.get('type') == 'refresh'
                and refresh_claims.get('sub') == get_jwt_identity()
            ):
                tokens_to_revoke.append(refresh_claims)
            else:
                current_app.logger.warning('Ignoring refresh token that does not match the logout user')
        except JWTExtendedException:
            current_app.logger.warning('Ignoring invalid refresh token in logout request')

    try:
        session_id = access_claims.get('session_id')
        if session_id:
            LoginSession.query.filter_by(
                id=session_id,
                user_id=get_jwt_identity(),
                revoked_at=None,
            ).update({'revoked_at': datetime.utcnow()}, synchronize_session=False)
        for claims in tokens_to_revoke:
            if not RevokedToken.query.filter_by(jti=claims['jti']).first():
                db.session.add(RevokedToken(
                    jti=claims['jti'],
                    user_id=str(claims['sub']),
                    token_type=claims['type'],
                    expires_at=datetime.fromtimestamp(claims['exp'], timezone.utc).replace(tzinfo=None),
                ))
        db.session.commit()
    except SQLAlchemyError:
        db.session.rollback()
        return jsonify({'error': 'Could not end the session securely'}), 500
    return jsonify({'message': 'Logout successful'}), 200


@auth_bp.route('/login/verify-2fa', methods=['POST'])
def verify_login_2fa():
    data = request.get_json(silent=True) or {}
    challenge_id = data.get('challenge_id')
    code = data.get('code')
    if not isinstance(challenge_id, str) or not isinstance(code, str):
        return jsonify({'error': 'A sign-in challenge and authenticator code are required'}), 400

    challenge = LoginChallenge.query.filter_by(id=challenge_id).first()
    if not challenge:
        return jsonify({'error': 'This sign-in challenge is invalid or has expired'}), 400
    if challenge.expires_at <= datetime.utcnow():
        db.session.delete(challenge)
        db.session.commit()
        return jsonify({'error': 'This sign-in challenge has expired. Sign in again.'}), 400
    if challenge.attempts >= 5:
        db.session.delete(challenge)
        db.session.commit()
        return jsonify({'error': 'Too many verification attempts. Sign in again.'}), 429

    security = AccountSecurity.query.get(challenge.user_id)
    if not security or not security.totp_secret or not verify_totp(security.totp_secret, code):
        challenge.attempts += 1
        db.session.commit()
        return jsonify({'error': 'The authenticator code is incorrect'}), 401

    user = User.query.get(challenge.user_id)
    if not user or not user.is_active:
        db.session.delete(challenge)
        db.session.commit()
        return jsonify({'error': 'Account is unavailable'}), 401

    db.session.delete(challenge)
    token_data = _finish_login(user, security)
    return jsonify({'message': 'Login successful', **token_data}), 200


@auth_bp.route('/security', methods=['GET'])
@jwt_required()
def get_security_settings():
    user_id = get_jwt_identity()
    security = account_security_for(user_id)
    current_session_id = get_jwt().get('session_id')
    sessions = LoginSession.query.filter_by(
        user_id=user_id,
        revoked_at=None,
    ).order_by(LoginSession.last_seen_at.desc()).all()
    db.session.commit()
    return jsonify({
        'two_factor_enabled': bool(security.totp_secret),
        'recovery_email': mask_email(security.recovery_email) if security.recovery_email_verified else None,
        'recovery_email_verified': bool(security.recovery_email_verified),
        'login_alerts_enabled': bool(security.login_alerts_enabled),
        'email_delivery_configured': smtp_is_configured(),
        'sessions': [{
            'id': session.id,
            'device': _describe_device(session.user_agent),
            'created_at': iso_utc(session.created_at),
            'last_seen_at': iso_utc(session.last_seen_at),
            'is_current': session.id == current_session_id,
        } for session in sessions],
    }), 200


@auth_bp.route('/2fa/setup', methods=['POST'])
@jwt_required()
def setup_two_factor():
    user = User.query.get(get_jwt_identity())
    data = request.get_json(silent=True) or {}
    password = data.get('password')
    if not user or not isinstance(password, str) or not user.check_password(password):
        return jsonify({'error': 'Enter your current password to set up two-factor authentication'}), 403

    security = account_security_for(user.id)
    if security.totp_secret:
        return jsonify({'error': 'Two-factor authentication is already enabled'}), 409
    secret = generate_totp_secret()
    security.pending_totp_secret = secret
    db.session.commit()
    account_label = quote(f'MindBridge:{user.email}')
    return jsonify({
        'secret': secret,
        'otpauth_uri': (
            f'otpauth://totp/{account_label}?secret={secret}'
            f'&issuer=MindBridge&algorithm=SHA1&digits=6&period=30'
        ),
    }), 200


@auth_bp.route('/2fa/enable', methods=['POST'])
@jwt_required()
def enable_two_factor():
    user = User.query.get(get_jwt_identity())
    data = request.get_json(silent=True) or {}
    security = AccountSecurity.query.get(user.id) if user else None
    if not security or not security.pending_totp_secret:
        return jsonify({'error': 'Start two-factor setup before confirming a code'}), 409
    if not verify_totp(security.pending_totp_secret, data.get('code')):
        return jsonify({'error': 'The authenticator code is incorrect'}), 400

    security.totp_secret = security.pending_totp_secret
    security.pending_totp_secret = None
    db.session.commit()
    return jsonify({'message': 'Two-factor authentication is enabled'}), 200


@auth_bp.route('/2fa/disable', methods=['POST'])
@jwt_required()
def disable_two_factor():
    user = User.query.get(get_jwt_identity())
    data = request.get_json(silent=True) or {}
    security = AccountSecurity.query.get(user.id) if user else None
    if (
        not user
        or not security
        or not security.totp_secret
        or not isinstance(data.get('password'), str)
        or not user.check_password(data['password'])
        or not verify_totp(security.totp_secret, data.get('code'))
    ):
        return jsonify({'error': 'Confirm your password and a valid authenticator code'}), 403
    security.totp_secret = None
    security.pending_totp_secret = None
    db.session.commit()
    return jsonify({'message': 'Two-factor authentication is disabled'}), 200


@auth_bp.route('/recovery-email', methods=['POST'])
@jwt_required()
def start_recovery_email_verification():
    user = User.query.get(get_jwt_identity())
    data = request.get_json(silent=True) or {}
    email = data.get('email')
    password = data.get('password')
    parsed_email = parseaddr(email)[1] if isinstance(email, str) else ''
    if not user or not isinstance(password, str) or not user.check_password(password):
        return jsonify({'error': 'Enter your current password to update your recovery email'}), 403
    if (
        not parsed_email
        or parsed_email != email.strip()
        or not re.fullmatch(r'[^@\s]+@[^@\s]+\.[^@\s]+', parsed_email)
        or len(parsed_email) > 255
    ):
        return jsonify({'error': 'Enter a valid recovery email address'}), 400
    if not smtp_is_configured():
        return jsonify({'error': 'Email delivery is not configured on this server'}), 503

    recent_verification = EmailVerification.query.filter(
        EmailVerification.user_id == user.id,
        EmailVerification.created_at >= datetime.utcnow() - timedelta(minutes=1),
    ).first()
    if recent_verification:
        return jsonify({'error': 'Wait one minute before requesting another verification code'}), 429

    challenge_id = secrets.token_urlsafe(32)
    code = f'{secrets.randbelow(1_000_000):06d}'
    code_hash = hmac.new(
        current_app.config['SECRET_KEY'].encode(),
        f'{challenge_id}:{code}'.encode(),
        hashlib.sha256,
    ).hexdigest()
    EmailVerification.query.filter_by(user_id=user.id).delete()
    challenge = EmailVerification(
        id=challenge_id,
        user_id=user.id,
        email=parsed_email,
        code_hash=code_hash,
        expires_at=datetime.utcnow() + timedelta(minutes=10),
    )
    db.session.add(challenge)
    db.session.commit()

    try:
        send_security_email(
            parsed_email,
            'Verify your MindBridge recovery email',
            f'Your verification code is {code}. It expires in 10 minutes.',
        )
    except Exception:
        current_app.logger.exception('Could not send recovery email verification for user %s', user.id)
        db.session.delete(challenge)
        db.session.commit()
        return jsonify({'error': 'Could not send the verification email. Check the address or try again later.'}), 503
    return jsonify({
        'message': 'Verification code sent',
        'challenge_id': challenge.id,
    }), 200


@auth_bp.route('/recovery-email/verify', methods=['POST'])
@jwt_required()
def verify_recovery_email():
    user_id = get_jwt_identity()
    data = request.get_json(silent=True) or {}
    challenge_id = data.get('challenge_id')
    if not isinstance(challenge_id, str):
        return jsonify({'error': 'A verification request and code are required'}), 400
    challenge = EmailVerification.query.filter_by(
        id=challenge_id,
        user_id=user_id,
    ).first()
    if not challenge:
        return jsonify({'error': 'This verification request is invalid or has expired'}), 400
    if challenge.expires_at <= datetime.utcnow() or challenge.attempts >= 5:
        db.session.delete(challenge)
        db.session.commit()
        return jsonify({'error': 'This verification request has expired. Request a new code.'}), 400
    code = data.get('code')
    expected_hash = hmac.new(
        current_app.config['SECRET_KEY'].encode(),
        f'{challenge.id}:{code}'.encode() if isinstance(code, str) else b'',
        hashlib.sha256,
    ).hexdigest()
    if not hmac.compare_digest(challenge.code_hash, expected_hash):
        challenge.attempts += 1
        db.session.commit()
        return jsonify({'error': 'The verification code is incorrect'}), 400

    security = account_security_for(user_id)
    security.recovery_email = challenge.email
    security.recovery_email_verified = True
    db.session.delete(challenge)
    db.session.commit()
    return jsonify({
        'message': 'Recovery email verified',
        'recovery_email': mask_email(security.recovery_email),
    }), 200


@auth_bp.route('/password-reset/request', methods=['POST'])
def request_password_reset():
    data = request.get_json(silent=True) or {}
    email = data.get('email')
    challenge_id = secrets.token_urlsafe(32)
    generic_response = {
        'message': 'If your account has a verified recovery email, a code will be sent.',
        'challenge_id': challenge_id,
        'email_delivery_configured': smtp_is_configured(),
    }
    if not isinstance(email, str):
        return jsonify(generic_response), 200

    user = User.query.filter_by(email=email.strip()).first()
    security = AccountSecurity.query.get(user.id) if user else None
    if (
        not user
        or not security
        or not security.recovery_email_verified
        or not security.recovery_email
        or not smtp_is_configured()
    ):
        return jsonify(generic_response), 200

    recent_challenge = PasswordResetChallenge.query.filter(
        PasswordResetChallenge.user_id == user.id,
        PasswordResetChallenge.created_at >= datetime.utcnow() - timedelta(minutes=1),
    ).first()
    if recent_challenge:
        return jsonify(generic_response), 200

    code = f'{secrets.randbelow(1_000_000):06d}'
    code_hash = hmac.new(
        current_app.config['SECRET_KEY'].encode(),
        f'{challenge_id}:{code}'.encode(),
        hashlib.sha256,
    ).hexdigest()
    challenge = PasswordResetChallenge(
        id=challenge_id,
        user_id=user.id,
        code_hash=code_hash,
        expires_at=datetime.utcnow() + timedelta(minutes=10),
    )
    db.session.add(challenge)
    db.session.commit()
    try:
        send_security_email(
            security.recovery_email,
            'Reset your MindBridge password',
            f'Your password reset code is {code}. It expires in 10 minutes.',
        )
    except Exception:
        current_app.logger.exception('Could not send a password reset email for user %s', user.id)
        db.session.delete(challenge)
        db.session.commit()
        return jsonify({'error': 'Could not send a recovery email. Please try again later.'}), 503
    return jsonify(generic_response), 200


@auth_bp.route('/password-reset/confirm', methods=['POST'])
def confirm_password_reset():
    data = request.get_json(silent=True) or {}
    challenge_id = data.get('challenge_id')
    code = data.get('code')
    new_password = data.get('new_password')
    if not isinstance(challenge_id, str) or not isinstance(code, str):
        return jsonify({'error': 'A recovery request and verification code are required'}), 400
    if not re.fullmatch(r'\d{6}', code):
        return jsonify({'error': 'Enter the 6-digit recovery code'}), 400
    if not isinstance(new_password, str) or not 8 <= len(new_password) <= 128:
        return jsonify({'error': 'New password must be between 8 and 128 characters'}), 400

    challenge = PasswordResetChallenge.query.filter_by(id=challenge_id).first()
    if not challenge:
        return jsonify({'error': 'This recovery request is invalid or has expired'}), 400
    if challenge.expires_at <= datetime.utcnow() or challenge.attempts >= 5:
        db.session.delete(challenge)
        db.session.commit()
        return jsonify({'error': 'This recovery request has expired. Request a new code.'}), 400

    expected_hash = hmac.new(
        current_app.config['SECRET_KEY'].encode(),
        f'{challenge.id}:{code}'.encode(),
        hashlib.sha256,
    ).hexdigest()
    if not hmac.compare_digest(challenge.code_hash, expected_hash):
        challenge.attempts += 1
        db.session.commit()
        return jsonify({'error': 'The recovery code is incorrect'}), 400

    user = User.query.get(challenge.user_id)
    security = account_security_for(user.id) if user else None
    if not user or not user.is_active or not security or not security.recovery_email_verified:
        db.session.delete(challenge)
        db.session.commit()
        return jsonify({'error': 'This recovery request is invalid or has expired'}), 400

    user.set_password(new_password)
    security.auth_epoch = (security.auth_epoch or 0) + 1
    LoginSession.query.filter_by(user_id=user.id, revoked_at=None).update(
        {'revoked_at': datetime.utcnow()},
        synchronize_session=False,
    )
    db.session.delete(challenge)
    db.session.commit()

    security_notice = None
    try:
        send_security_email(
            security.recovery_email,
            'Your MindBridge password was changed',
            'Your MindBridge password was reset. If you did not make this change, contact support immediately.',
        )
    except Exception:
        current_app.logger.exception('Could not send a password reset confirmation for user %s', user.id)
        security_notice = 'The password was reset, but the confirmation email could not be sent.'
    return jsonify({
        'message': 'Password reset successfully. Sign in with your new password.',
        **({'security_notice': security_notice} if security_notice else {}),
    }), 200


@auth_bp.route('/security/login-alerts', methods=['PUT'])
@jwt_required()
def update_login_alerts():
    user_id = get_jwt_identity()
    data = request.get_json(silent=True) or {}
    enabled = data.get('enabled')
    if not isinstance(enabled, bool):
        return jsonify({'error': 'enabled must be true or false'}), 400

    security = account_security_for(user_id)
    if enabled and not smtp_is_configured():
        return jsonify({'error': 'Email delivery is not configured on this server'}), 503
    if enabled and not security.recovery_email_verified:
        return jsonify({'error': 'Verify a recovery email before enabling sign-in alerts'}), 409
    security.login_alerts_enabled = enabled
    db.session.commit()
    return jsonify({'login_alerts_enabled': enabled}), 200


@auth_bp.route('/sessions/<string:session_id>', methods=['DELETE'])
@jwt_required()
def revoke_login_session(session_id):
    session = LoginSession.query.filter_by(
        id=session_id,
        user_id=get_jwt_identity(),
        revoked_at=None,
    ).first()
    if not session:
        return jsonify({'error': 'Active session not found'}), 404
    if session.id == get_jwt().get('session_id'):
        return jsonify({'error': 'Use sign out to end your current session'}), 400
    session.revoked_at = datetime.utcnow()
    db.session.commit()
    return jsonify({'message': 'Session signed out'}), 200


@auth_bp.route('/sessions/revoke-others', methods=['POST'])
@jwt_required()
def revoke_other_login_sessions():
    user = User.query.get(get_jwt_identity())
    data = request.get_json(silent=True) or {}
    if not user or not isinstance(data.get('password'), str) or not user.check_password(data['password']):
        return jsonify({'error': 'Enter your current password to sign out other devices'}), 403

    security = account_security_for(user.id)
    current_session_id = get_jwt().get('session_id')
    current_session = LoginSession.query.filter_by(
        id=current_session_id,
        user_id=user.id,
        revoked_at=None,
    ).first() if current_session_id else None
    if not current_session:
        current_session = create_login_session(user, security, request.user_agent.string)
    LoginSession.query.filter(
        LoginSession.user_id == user.id,
        LoginSession.id != current_session.id,
        LoginSession.revoked_at.is_(None),
    ).update({'revoked_at': datetime.utcnow()}, synchronize_session=False)
    security.auth_epoch = (security.auth_epoch or 0) + 1
    current_session.last_seen_at = datetime.utcnow()
    db.session.commit()
    return jsonify({
        'message': 'All other devices have been signed out',
        **issue_session_tokens(user, security, current_session),
    }), 200


@auth_bp.route('/change-password', methods=['PUT'])
@jwt_required()
def change_password():
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        if not user:
            return jsonify({'error': 'User not found'}), 404

        data = request.get_json(silent=True) or {}
        current_password = data.get('current_password')
        new_password = data.get('new_password')

        if not isinstance(current_password, str) or not current_password or not isinstance(new_password, str) or not new_password:
            return jsonify({'error': 'Both current_password and new_password are required'}), 400

        if len(new_password) < 8 or len(new_password) > 128:
            return jsonify({'error': 'New password must be between 8 and 128 characters'}), 400

        if not user.check_password(current_password):
            return jsonify({'error': 'Current password is incorrect'}), 403

        user.set_password(new_password)
        security = account_security_for(user.id)
        current_session_id = get_jwt().get('session_id')
        current_session = LoginSession.query.filter_by(
            id=current_session_id,
            user_id=user.id,
            revoked_at=None,
        ).first() if current_session_id else None
        if not current_session:
            current_session = create_login_session(user, security, request.user_agent.string)
        LoginSession.query.filter(
            LoginSession.user_id == user.id,
            LoginSession.id != current_session.id,
            LoginSession.revoked_at.is_(None),
        ).update({'revoked_at': datetime.utcnow()}, synchronize_session=False)
        security.auth_epoch = (security.auth_epoch or 0) + 1
        current_session.last_seen_at = datetime.utcnow()
        db.session.commit()

        return jsonify({
            'message': 'Password changed successfully. Other devices have been signed out.',
            **issue_session_tokens(user, security, current_session),
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/deactivate', methods=['POST'])
@jwt_required()
def deactivate_account():
    user = User.query.get(get_jwt_identity())
    data = request.get_json(silent=True) or {}
    if not user or not isinstance(data.get('password'), str) or not user.check_password(data['password']):
        return jsonify({'error': 'Enter your current password to deactivate your account'}), 403

    user.is_active = False
    LoginSession.query.filter_by(
        user_id=user.id,
        revoked_at=None,
    ).update({'revoked_at': datetime.utcnow()}, synchronize_session=False)
    db.session.commit()
    return jsonify({'message': 'Your account has been deactivated'}), 200


@auth_bp.route('/account', methods=['DELETE'])
@jwt_required()
def delete_account():
    user = User.query.get(get_jwt_identity())
    data = request.get_json(silent=True) or {}
    if not user or not isinstance(data.get('password'), str) or not user.check_password(data['password']):
        return jsonify({'error': 'Enter your current password to delete your account'}), 403
    if data.get('confirmation') != 'DELETE':
        return jsonify({'error': 'Type DELETE to confirm permanent account removal'}), 400

    try:
        for room in TeamRoom.query.filter_by(owner_id=user.id).all():
            db.session.delete(room)
        db.session.flush()

        for table in db.Model.metadata.sorted_tables:
            if table.name == User.__tablename__:
                continue
            for column in table.columns:
                references_user = any(
                    foreign_key.column.table.name == User.__tablename__
                    for foreign_key in column.foreign_keys
                )
                if not references_user:
                    continue
                if table.name == 'courses' and column.name == 'instructor_id':
                    db.session.execute(
                        table.update().where(column == user.id).values({column.name: None})
                    )
                elif table.name == 'battles' and column.name in {'creator_id', 'winner_id'}:
                    db.session.execute(
                        table.update().where(column == user.id).values({column.name: None})
                    )
                else:
                    db.session.execute(table.delete().where(column == user.id))

        db.session.delete(user)
        db.session.commit()
    except Exception:
        db.session.rollback()
        current_app.logger.exception('Could not delete account %s', user.id)
        return jsonify({'error': 'Account data could not be removed. Please contact support.'}), 500

    return jsonify({'message': 'Your account and personal data have been permanently removed'}), 200