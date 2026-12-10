'use client';

import { useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotification } from '@/context/NotificationContext';

function isInsideQuietHours(preferences) {
  if (!preferences.quietHours) return false;
  const [startHour, startMinute] = preferences.quietHoursStart.split(':').map(Number);
  const [endHour, endMinute] = preferences.quietHoursEnd.split(':').map(Number);
  const now = new Date();
  const minutesNow = now.getHours() * 60 + now.getMinutes();
  const start = startHour * 60 + startMinute;
  const end = endHour * 60 + endMinute;
  if (start === end) return true;
  if (start < end) return minutesNow >= start && minutesNow < end;
  return minutesNow >= start || minutesNow < end;
}
import api from '@/services/api';

const HEARTBEAT_INTERVAL_MS = 30_000;

function getLocalStudyDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function playReminderSound() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.12, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.6);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.6);
    oscillator.onended = () => audioContext.close();
  } catch (error) {
    console.warn('Could not play the study reminder sound:', error);
  }
}

export default function StudyProgressTracker() {
  const { user, loading } = useAuth();
  const { addNotification } = useNotification();
  const preferencesRef = useRef({
    dailyStudyTarget: 30,
    studyReminderSchedule: '18:00',
    studyRemindersEnabled: true,
    notificationSound: true,
    notifications: true,
    quietHours: false,
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
    browserNotifications: false,
    learningGoals: '',
    aiReminderFrequency: 'daily',
    aiWeakTopics: '',
  });
  const inFlightRef = useRef(false);
  const pendingActivityRef = useRef(null);
  const notifiedKeysRef = useRef(new Set());
  const lastHeartbeatErrorRef = useRef('');

  useEffect(() => {
    if (loading || !user?.id) return undefined;

    let active = true;
    const notify = (message) => {
      if (!preferencesRef.current.notifications) return;
      if (isInsideQuietHours(preferencesRef.current)) return;
      addNotification(message, 'success', 12_000);
      if (preferencesRef.current.notificationSound) playReminderSound();
      if (
        preferencesRef.current.browserNotifications
        && 'Notification' in window
        && window.Notification.permission === 'granted'
      ) {
        try {
          new window.Notification('MindBridge Study Reminder', { body: message });
        } catch (error) {
          console.warn('Could not display the system study notification:', error);
        }
      }
    };

    const notifyOnce = (key, message) => {
      if (notifiedKeysRef.current.has(key)) return;
      try {
        if (window.localStorage.getItem(key)) return;
        window.localStorage.setItem(key, 'true');
      } catch (error) {
        console.warn('Could not persist study reminder state:', error);
      }
      notifiedKeysRef.current.add(key);
      notify(message);
    };

    const applyProgress = (progress) => {
      if (!active || !progress) return;
      preferencesRef.current = {
        ...preferencesRef.current,
        dailyStudyTarget: progress.target_minutes ?? preferencesRef.current.dailyStudyTarget,
        studyReminderSchedule: progress.study_reminder_schedule || preferencesRef.current.studyReminderSchedule,
        studyRemindersEnabled: progress.study_reminders_enabled ?? preferencesRef.current.studyRemindersEnabled,
        notificationSound: progress.notification_sound ?? preferencesRef.current.notificationSound,
        notifications: progress.notification_preferences?.notifications ?? preferencesRef.current.notifications,
        quietHours: progress.notification_preferences?.quietHours ?? preferencesRef.current.quietHours,
        quietHoursStart: progress.notification_preferences?.quietHoursStart ?? preferencesRef.current.quietHoursStart,
        quietHoursEnd: progress.notification_preferences?.quietHoursEnd ?? preferencesRef.current.quietHoursEnd,
        browserNotifications: progress.notification_preferences?.browserNotifications ?? preferencesRef.current.browserNotifications,
        learningGoals: progress.learning_goal ?? preferencesRef.current.learningGoals,
        aiReminderFrequency: progress.ai_reminder_frequency || preferencesRef.current.aiReminderFrequency,
        aiWeakTopics: progress.ai_weak_topics ?? preferencesRef.current.aiWeakTopics,
      };
      window.dispatchEvent(new CustomEvent('mindbridge:study-progress', { detail: progress }));

      if (progress.target_reached) {
        const target = progress.target_minutes || 0;
        const goal = progress.learning_goal?.trim();
        const message = goal
          ? `Daily target reached. Your learning goal is marked achieved: ${goal}`
          : `Daily study target reached: ${target} minutes. Great work!`;
        notifyOnce(`mb-study-target-${progress.study_date}-${target}`, message);
      }
    };

    const sendHeartbeat = async (isActive) => {
      if (inFlightRef.current) {
        pendingActivityRef.current = isActive;
        return;
      }
      inFlightRef.current = true;
      try {
        const response = await api.post('/student/study-activity', {
          study_date: getLocalStudyDate(),
          active: isActive,
        }, { keepalive: !isActive });
        if (!active) return;
        if (response.error) {
          if (lastHeartbeatErrorRef.current !== response.message) {
            console.error('Study activity tracking failed:', response.message);
            lastHeartbeatErrorRef.current = response.message || 'Request failed';
            addNotification('Study time is not syncing. Your target progress may be delayed.', 'error', 10_000);
          }
          return;
        }
        lastHeartbeatErrorRef.current = '';
        applyProgress(response.data);
      } catch (error) {
        if (active && lastHeartbeatErrorRef.current !== error.message) {
          console.error('Study activity tracking failed:', error);
          lastHeartbeatErrorRef.current = error.message || 'Request failed';
          addNotification('Study time is not syncing. Your target progress may be delayed.', 'error', 10_000);
        }
      } finally {
        inFlightRef.current = false;
        if (pendingActivityRef.current !== null) {
          const pendingActivity = pendingActivityRef.current;
          pendingActivityRef.current = null;
          sendHeartbeat(pendingActivity);
        }
      }
    };

    const checkReminderSchedule = () => {
      const preferences = preferencesRef.current;
      if (!preferences.studyReminderSchedule) return;

      const [hour, minute] = preferences.studyReminderSchedule.split(':').map(Number);
      const now = new Date();
      const scheduledTime = new Date(now);
      scheduledTime.setHours(hour, minute, 0, 0);
      const delaySinceReminder = now.getTime() - scheduledTime.getTime();
      if (delaySinceReminder < 0 || delaySinceReminder > 15 * 60_000) return;

      if (preferences.studyRemindersEnabled) {
        const scheduleKey = `mb-study-reminder-${getLocalStudyDate()}-${preferences.studyReminderSchedule}`;
        const goal = preferences.learningGoals?.trim();
        const message = goal
          ? `Your study reminder is due. Continue working toward: ${goal}`
          : `Your study reminder is due. Your daily target is ${preferences.dailyStudyTarget} minutes.`;
        notifyOnce(scheduleKey, message);
      }

      const frequency = preferences.aiReminderFrequency;
      const revisionDue = frequency === 'daily' || (frequency === 'weekly' && now.getDay() === 1);
      if (!revisionDue) return;
      const revisionKey = frequency === 'weekly'
        ? `mb-revision-reminder-${user.id}-week-${getLocalStudyDate()}`
        : `mb-revision-reminder-${user.id}-day-${getLocalStudyDate()}`;
      const priorityTopics = preferences.aiWeakTopics
        ?.split(',')
        .map(topic => topic.trim())
        .filter(Boolean);
      const revisionMessage = priorityTopics?.length
        ? `Revision reminder: review ${priorityTopics.join(', ')}.`
        : 'Revision reminder: revisit a recent lesson or quiz topic.';
      notifyOnce(revisionKey, revisionMessage);
    };

    const onVisibilityChange = () => {
      sendHeartbeat(document.visibilityState === 'visible');
    };

    const onPreferencesUpdated = (event) => {
      if (event.detail) {
        preferencesRef.current = {
          ...preferencesRef.current,
          ...event.detail,
          ...(event.detail.notificationPreferences || {}),
        };
      }
    };

    const onBeforeUnload = () => sendHeartbeat(false);

    sendHeartbeat(document.visibilityState === 'visible');
    const heartbeatTimer = window.setInterval(() => {
      if (document.visibilityState === 'visible') sendHeartbeat(true);
    }, HEARTBEAT_INTERVAL_MS);
    const reminderTimer = window.setInterval(checkReminderSchedule, 10_000);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('mindbridge:learning-preferences-updated', onPreferencesUpdated);
    window.addEventListener('beforeunload', onBeforeUnload);

    return () => {
      sendHeartbeat(false);
      active = false;
      window.clearInterval(heartbeatTimer);
      window.clearInterval(reminderTimer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('mindbridge:learning-preferences-updated', onPreferencesUpdated);
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [addNotification, loading, user?.id]);

  return null;
}
