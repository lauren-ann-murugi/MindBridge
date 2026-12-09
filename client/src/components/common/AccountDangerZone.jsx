'use client';

import { useState } from 'react';
import Link from 'next/link';
import api from '@/services/api';
import { useAuth } from '@/context/AuthContext';
import styles from './AccountDangerZone.module.css';

export default function AccountDangerZone() {
  const { logout } = useAuth();
  const [action, setAction] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const closeDialog = () => {
    if (submitting) return;
    setAction('');
    setPassword('');
    setConfirmation('');
    setError('');
  };

  const submitAccountAction = async (event) => {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError('');
    try {
      const response = action === 'deactivate'
        ? await api.post('/auth/deactivate', { password })
        : await api.delete('/auth/account', { password, confirmation });
      if (response.error) throw new Error(response.message || 'The account request could not be completed.');
      logout({ skipServer: true });
    } catch (requestError) {
      setError(requestError.message || 'The account request could not be completed.');
      setSubmitting(false);
    }
  };

  return (
    <section className={styles.card} aria-labelledby="account-danger-title">
      <div className={styles.content}>
        <span className={styles.eyebrow}>Account changes</span>
        <h3 id="account-danger-title" className={styles.title}>Deactivate or delete account</h3>
        <p className={styles.description}>
          Deactivation blocks sign-in until support restores access. Permanent deletion removes your profile, learning progress, personal study data, and AI Twin conversations.
        </p>
        <Link className={styles.supportLink} href="/student/support">Contact support</Link>
      </div>
      <div className={styles.actions}>
        <button type="button" className={styles.deactivateButton} onClick={() => { setAction('deactivate'); setError(''); }}>
          Deactivate
        </button>
        <button type="button" className={styles.deleteButton} onClick={() => { setAction('delete'); setError(''); }}>
          Delete permanently
        </button>
      </div>
      {action && (
        <div className={styles.dialogBackdrop}>
          <form
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="account-action-title"
            onSubmit={submitAccountAction}
          >
            <h4 id="account-action-title">{action === 'delete' ? 'Permanently delete your account?' : 'Deactivate your account?'}</h4>
            <p>
              {action === 'delete'
                ? 'This cannot be undone. Your personal profile and learning data will be removed.'
                : 'You will be signed out and will need support to restore access.'}
            </p>
            <label className={styles.confirmField}>
              Current password
              <input
                type="password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
            </label>
            {action === 'delete' && (
              <label className={styles.confirmField}>
                Type DELETE to confirm
                <input
                  type="text"
                  value={confirmation}
                  onChange={event => setConfirmation(event.target.value)}
                  autoComplete="off"
                  required
                />
              </label>
            )}
            {error && <p className={styles.notice} role="alert">{error}</p>}
            <div className={styles.dialogActions}>
              <button type="button" className={styles.cancelButton} onClick={closeDialog} disabled={submitting}>Cancel</button>
              <button
                type="submit"
                className={action === 'delete' ? styles.deleteButton : styles.deactivateButton}
                disabled={submitting || (action === 'delete' && confirmation !== 'DELETE')}
              >
                {submitting ? 'Processing…' : action === 'delete' ? 'Delete account' : 'Deactivate account'}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
