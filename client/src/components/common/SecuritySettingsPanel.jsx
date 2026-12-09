'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  KeyRound,
  LockKeyhole,
  MonitorSmartphone,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import AccountDangerZone from './AccountDangerZone';
import styles from './SecuritySettingsPanel.module.css';

const emptySecurity = {
  two_factor_enabled: false,
  recovery_email: null,
  recovery_email_verified: false,
  login_alerts_enabled: false,
  email_delivery_configured: false,
  sessions: [],
};

function Field({ label, value, onChange, type = 'text', autoComplete }) {
  return (
    <label className={styles.field}>
      <span>{label}</span>
      <input
        type={type}
        value={value}
        onChange={event => onChange(event.target.value)}
        autoComplete={autoComplete}
        required
      />
    </label>
  );
}

function formatDate(value) {
  if (!value) return 'Unknown';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? 'Unknown'
    : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export default function SecuritySettingsPanel() {
  const { updateAuthTokens } = useAuth();
  const [security, setSecurity] = useState(emptySecurity);
  const [loading, setLoading] = useState(true);
  const [securityLoaded, setSecurityLoaded] = useState(false);
  const [busy, setBusy] = useState('');
  const [message, setMessage] = useState(null);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const [totp, setTotp] = useState(null);
  const [totpPassword, setTotpPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [recovery, setRecovery] = useState({ email: '', password: '', challengeId: '', code: '' });
  const [revokePassword, setRevokePassword] = useState('');
  const [disableMfa, setDisableMfa] = useState(false);

  const showMessage = (text, type = 'success') => setMessage({ text, type });
  const checkResponse = (response, fallback) => {
    if (response.error) throw new Error(response.message || fallback);
    return response.data;
  };

  const loadSecurity = async () => {
    const response = await api.get('/auth/security');
    const data = checkResponse(response, 'Could not load security settings.');
    setSecurity({ ...emptySecurity, ...data });
    setSecurityLoaded(true);
  };

  useEffect(() => {
    let active = true;
    api.get('/auth/security').then((response) => {
      if (response.error) throw new Error(response.message || 'Could not load security settings.');
      if (active) {
        setSecurity({ ...emptySecurity, ...response.data });
        setSecurityLoaded(true);
      }
    }).catch((error) => {
      if (active) showMessage(error.message || 'Could not load security settings.', 'error');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  const runAction = async (name, action) => {
    setBusy(name);
    setMessage(null);
    try {
      await action();
    } catch (error) {
      showMessage(error.message || 'The request could not be completed.', 'error');
    } finally {
      setBusy('');
    }
  };

  const updatePassword = async (event) => {
    event.preventDefault();
    if (passwords.next !== passwords.confirm) {
      showMessage('The new passwords do not match.', 'error');
      return;
    }
    if (passwords.next.length < 8 || passwords.next.length > 128) {
      showMessage('Use a password between 8 and 128 characters.', 'error');
      return;
    }
    await runAction('password', async () => {
      const data = checkResponse(await api.put('/auth/change-password', {
        current_password: passwords.current,
        new_password: passwords.next,
      }), 'Could not update your password.');
      updateAuthTokens(data);
      setPasswords({ current: '', next: '', confirm: '' });
      showMessage('Your password has been updated.');
    });
  };

  const beginTwoFactor = async (event) => {
    event.preventDefault();
    await runAction('totp-setup', async () => {
      const data = checkResponse(
        await api.post('/auth/2fa/setup', { password: totpPassword }),
        'Could not start two-factor setup.'
      );
      setTotp(data);
      setTotpCode('');
      setTotpPassword('');
    });
  };

  const confirmTwoFactor = async (event) => {
    event.preventDefault();
    await runAction('totp-enable', async () => {
      checkResponse(await api.post('/auth/2fa/enable', { code: totpCode }), 'Could not enable two-factor authentication.');
      setTotp(null);
      setTotpCode('');
      await loadSecurity();
      showMessage('Two-factor authentication is enabled.');
    });
  };

  const turnOffTwoFactor = async (event) => {
    event.preventDefault();
    await runAction('totp-disable', async () => {
      checkResponse(await api.post('/auth/2fa/disable', {
        password: totpPassword,
        code: totpCode,
      }), 'Could not disable two-factor authentication.');
      setDisableMfa(false);
      setTotpCode('');
      setTotpPassword('');
      await loadSecurity();
      showMessage('Two-factor authentication is disabled.');
    });
  };

  const requestRecoveryCode = async (event) => {
    event.preventDefault();
    await runAction('recovery-request', async () => {
      const data = checkResponse(await api.post('/auth/recovery-email', {
        email: recovery.email,
        password: recovery.password,
      }), 'Could not send the verification code.');
      setRecovery(current => ({ ...current, password: '', challengeId: data.challenge_id }));
      showMessage('A verification code has been sent to that address.');
    });
  };

  const verifyRecoveryCode = async (event) => {
    event.preventDefault();
    await runAction('recovery-verify', async () => {
      checkResponse(await api.post('/auth/recovery-email/verify', {
        challenge_id: recovery.challengeId,
        code: recovery.code,
      }), 'Could not verify the recovery email.');
      setRecovery({ email: '', password: '', challengeId: '', code: '' });
      await loadSecurity();
      showMessage('Your recovery email is verified.');
    });
  };

  const toggleLoginAlerts = async (event) => {
    const enabled = event.target.checked;
    await runAction('alerts', async () => {
      checkResponse(await api.put('/auth/security/login-alerts', { enabled }), 'Could not update login alerts.');
      await loadSecurity();
      showMessage(enabled ? 'New sign-in email alerts are on.' : 'New sign-in email alerts are off.');
    });
  };

  const revokeSession = async (sessionId) => {
    await runAction(`session-${sessionId}`, async () => {
      checkResponse(await api.delete(`/auth/sessions/${sessionId}`), 'Could not sign out that device.');
      await loadSecurity();
      showMessage('That device has been signed out.');
    });
  };

  const revokeOtherSessions = async (event) => {
    event.preventDefault();
    await runAction('revoke-others', async () => {
      const data = checkResponse(
        await api.post('/auth/sessions/revoke-others', { password: revokePassword }),
        'Could not sign out other devices.'
      );
      updateAuthTokens(data);
      setRevokePassword('');
      await loadSecurity();
      showMessage('All other devices have been signed out.');
    });
  };

  return (
    <div className={styles.panel}>
      <header className={styles.hero}>
        <div className={styles.heroIcon}><ShieldCheck size={22} /></div>
        <div>
          <p className={styles.eyebrow}>Account security</p>
          <h2>Security &amp; sessions</h2>
          <p>Protect your sign-in, keep recovery options current, and review devices with access to your account.</p>
        </div>
      </header>

      {message && (
        <div className={`${styles.message} ${message.type === 'error' ? styles.error : styles.success}`} role={message.type === 'error' ? 'alert' : 'status'}>
          {message.type === 'error' ? <ShieldCheck size={17} /> : <CheckCircle2 size={17} />}
          <span>{message.text}</span>
        </div>
      )}

      <section className={styles.card}>
        <div className={styles.sectionHeading}>
          <div className={styles.sectionIcon}><LockKeyhole size={18} /></div>
          <div>
            <h3>Sign-in protection</h3>
            <p>Add a second step at sign-in and keep a recovery address ready.</p>
          </div>
        </div>

        <div className={styles.securityRow}>
          <div className={styles.rowCopy}>
            <strong>Authenticator app</strong>
            <span>{security.two_factor_enabled ? 'A verification code is required when you sign in.' : 'Use a time-based code from an authenticator app.'}</span>
          </div>
          <span className={`${styles.status} ${security.two_factor_enabled ? styles.statusOn : ''}`}>
            {!securityLoaded ? 'Unavailable' : security.two_factor_enabled ? 'Enabled' : 'Not set up'}
          </span>
        </div>
        {securityLoaded && !security.two_factor_enabled && !totp && (
          <form className={styles.inlineForm} onSubmit={beginTwoFactor}>
            <Field label="Current password" type="password" autoComplete="current-password" value={totpPassword} onChange={setTotpPassword} />
            <button type="submit" className={styles.primaryButton} disabled={busy === 'totp-setup'}>
              {busy === 'totp-setup' ? 'Preparing…' : 'Set up 2FA'}
            </button>
          </form>
        )}
        {totp && (
          <form className={styles.setupBox} onSubmit={confirmTwoFactor}>
            <p>In your authenticator app, add an account using this setup key:</p>
            <code className={styles.secret}>{totp.secret}</code>
            <a href={totp.otpauth_uri} className={styles.otpLink}>Open in authenticator app</a>
            <Field label="6-digit authenticator code" value={totpCode} onChange={setTotpCode} autoComplete="one-time-code" />
            <div className={styles.actions}>
              <button type="button" className={styles.secondaryButton} onClick={() => setTotp(null)}>Cancel</button>
              <button type="submit" className={styles.primaryButton} disabled={busy === 'totp-enable'}>
                {busy === 'totp-enable' ? 'Verifying…' : 'Verify and enable'}
              </button>
            </div>
          </form>
        )}
        {securityLoaded && security.two_factor_enabled && !disableMfa && (
          <button type="button" className={styles.textButton} onClick={() => setDisableMfa(true)}>Turn off two-factor authentication</button>
        )}
        {securityLoaded && security.two_factor_enabled && disableMfa && (
          <form className={styles.inlineForm} onSubmit={turnOffTwoFactor}>
            <Field label="Current password" type="password" autoComplete="current-password" value={totpPassword} onChange={setTotpPassword} />
            <Field label="Authenticator code" value={totpCode} onChange={setTotpCode} autoComplete="one-time-code" />
            <button type="submit" className={styles.dangerButton} disabled={busy === 'totp-disable'}>Confirm and turn off</button>
            <button type="button" className={styles.textButton} onClick={() => setDisableMfa(false)}>Cancel</button>
          </form>
        )}

        <div className={styles.securityRow}>
          <div className={styles.rowCopy}>
            <strong>Recovery email</strong>
            <span>
              {!securityLoaded
                ? 'Recovery-email status could not be loaded.'
                : security.recovery_email || 'Add a verified address to help protect access to your account.'}
            </span>
          </div>
          <span className={`${styles.status} ${security.recovery_email_verified ? styles.statusOn : ''}`}>
            {!securityLoaded ? 'Unavailable' : security.recovery_email_verified ? 'Verified' : 'Not set'}
          </span>
        </div>
        {securityLoaded && !security.email_delivery_configured && (
          <p className={styles.note}>Email verification is unavailable until the service is configured by the site administrator.</p>
        )}
        {securityLoaded && security.email_delivery_configured && (
          <form className={styles.inlineForm} onSubmit={recovery.challengeId ? verifyRecoveryCode : requestRecoveryCode}>
            {!recovery.challengeId ? (
              <>
                <Field label="Recovery email address" type="email" autoComplete="email" value={recovery.email} onChange={value => setRecovery(current => ({ ...current, email: value }))} />
                <Field label="Current password" type="password" autoComplete="current-password" value={recovery.password} onChange={value => setRecovery(current => ({ ...current, password: value }))} />
                <button type="submit" className={styles.primaryButton} disabled={busy === 'recovery-request'}>Send verification code</button>
              </>
            ) : (
              <>
                <Field label="Verification code" value={recovery.code} onChange={value => setRecovery(current => ({ ...current, code: value }))} autoComplete="one-time-code" />
                <button type="submit" className={styles.primaryButton} disabled={busy === 'recovery-verify'}>Verify email</button>
                <button
                  type="button"
                  className={styles.textButton}
                  onClick={() => setRecovery(current => ({ ...current, challengeId: '', code: '' }))}
                >
                  Request another code
                </button>
              </>
            )}
          </form>
        )}

        <div className={styles.securityRow}>
          <div className={styles.rowCopy}>
            <strong>New sign-in alerts</strong>
            <span>Email when your account is used to sign in.</span>
          </div>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={security.login_alerts_enabled}
              onChange={toggleLoginAlerts}
              disabled={!securityLoaded || !security.email_delivery_configured || !security.recovery_email_verified || busy === 'alerts'}
            />
            <span aria-hidden="true" />
            <span className={styles.srOnly}>Enable new sign-in email alerts</span>
          </label>
        </div>
        {securityLoaded && security.email_delivery_configured && !security.recovery_email_verified && (
          <p className={styles.note}>Verify a recovery email before enabling sign-in alerts.</p>
        )}
      </section>

      <form className={styles.card} onSubmit={updatePassword}>
        <div className={styles.sectionHeading}>
          <div className={styles.sectionIcon}><KeyRound size={18} /></div>
          <div>
            <h3>Change password</h3>
            <p>Choose a unique password you do not use on other sites.</p>
          </div>
        </div>
        <div className={styles.fieldGrid}>
          <Field label="Current password" type="password" autoComplete="current-password" value={passwords.current} onChange={value => setPasswords(current => ({ ...current, current: value }))} />
          <Field label="New password" type="password" autoComplete="new-password" value={passwords.next} onChange={value => setPasswords(current => ({ ...current, next: value }))} />
          <Field label="Confirm new password" type="password" autoComplete="new-password" value={passwords.confirm} onChange={value => setPasswords(current => ({ ...current, confirm: value }))} />
        </div>
        <div className={styles.formFooter}>
          <span>Use 8–128 characters.</span>
          <button type="submit" className={styles.primaryButton} disabled={busy === 'password'}>
            {busy === 'password' ? 'Updating…' : 'Update password'}
          </button>
        </div>
      </form>

      <section className={styles.card}>
        <div className={styles.sectionHeading}>
          <div className={styles.sectionIcon}><MonitorSmartphone size={18} /></div>
          <div>
            <h3>Signed-in devices</h3>
            <p>Sessions are created when you sign in. End access for any device you no longer use.</p>
          </div>
        </div>
        {loading ? <p className={styles.note}>Loading signed-in devices…</p> : !securityLoaded ? (
          <p className={styles.note}>Signed-in devices could not be loaded. Try again shortly.</p>
        ) : security.sessions.length === 0 ? (
          <p className={styles.note}>There are no active device sessions to show.</p>
        ) : (
          <div className={styles.sessionList}>
            {security.sessions.map(session => (
              <div className={styles.session} key={session.id}>
                <div className={styles.deviceIcon}><MonitorSmartphone size={17} /></div>
                <div className={styles.sessionCopy}>
                  <strong>{session.device}</strong>
                  <span>{session.is_current ? 'This device' : 'Signed in'} · Last active {formatDate(session.last_seen_at)}</span>
                </div>
                {session.is_current ? <span className={`${styles.status} ${styles.statusOn}`}>Current</span> : (
                  <button
                    type="button"
                    className={styles.iconButton}
                    aria-label={`Sign out ${session.device}`}
                    title="Sign out this device"
                    onClick={() => revokeSession(session.id)}
                    disabled={busy === `session-${session.id}`}
                  ><Trash2 size={16} /></button>
                )}
              </div>
            ))}
          </div>
        )}
        <p className={styles.note}>This also invalidates older sign-ins that cannot be listed individually.</p>
        <form className={styles.inlineForm} onSubmit={revokeOtherSessions}>
          <Field label="Current password" type="password" autoComplete="current-password" value={revokePassword} onChange={setRevokePassword} />
          <button type="submit" className={styles.secondaryButton} disabled={busy === 'revoke-others'}>
            {busy === 'revoke-others' ? 'Signing out…' : 'Sign out all other devices'}
          </button>
        </form>
      </section>

      <AccountDangerZone />
    </div>
  );
}
