'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Bell, CheckCheck, Inbox, Trash2, X } from 'lucide-react'
import { timeAgo } from '@/lib/helpers'
import { useNotification } from '@/context/NotificationContext'
import styles from './NotificationBell.module.css'

export default function NotificationBell() {
  const {
    notifications,
    unreadCount,
    markAllRead,
    markRead,
    dismiss,
  } = useNotification()
  const [open, setOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const ref = useRef(null)
  const panelId = `notification-panel-${useId().replaceAll(':', '')}`
  const gradientPrefix = useId().replaceAll(':', '')
  const visibleNotifications = filter === 'unread'
    ? notifications.filter(notification => !notification.read)
    : notifications

  useEffect(() => {
    const handlePointerDown = event => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    const handleKeyDown = event => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div ref={ref} className={styles.notificationRoot}>
      <button
        type="button"
        aria-label={`Notifications: ${notifications.length} total, ${unreadCount} unread`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(current => !current)}
        className={styles.notificationButton}
      >
        <span className={styles.bellContainer} aria-hidden="true">
          <span className={styles.bell} />
        </span>
        {unreadCount > 0 && (
          <span className={styles.badge} aria-label={`${unreadCount} unread`}>
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <section
          id={panelId}
          className={styles.notificationPanel}
          aria-label="Notification center"
        >
          <header className={styles.panelHeader}>
            <div className={styles.panelHeading}>
              <span className={styles.panelIcon}><Inbox size={17} /></span>
              <div>
                <h2 className={styles.panelTitle}>Notifications</h2>
                <p className={styles.panelSummary}>
                  {notifications.length} total
                  <span aria-hidden="true"> · </span>
                  {unreadCount} unread
                </p>
              </div>
            </div>
            <div className={styles.headerActions}>
              {unreadCount > 0 && (
                <button
                  type="button"
                  className={styles.markAllButton}
                  onClick={markAllRead}
                  title="Mark all notifications as read"
                >
                  <CheckCheck size={15} />
                  <span>Read all</span>
                </button>
              )}
              <button
                type="button"
                className={styles.closeButton}
                aria-label="Close notifications"
                onClick={() => setOpen(false)}
              >
                <X size={17} />
              </button>
            </div>
          </header>

          <div className={styles.filterBar} aria-label="Filter notifications">
            <button
              type="button"
              className={`${styles.filterButton} ${filter === 'all' ? styles.filterActive : ''}`}
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
            >
              All
              <span>{notifications.length}</span>
            </button>
            <button
              type="button"
              className={`${styles.filterButton} ${filter === 'unread' ? styles.filterActive : ''}`}
              aria-pressed={filter === 'unread'}
              onClick={() => setFilter('unread')}
            >
              Unread
              <span>{unreadCount}</span>
            </button>
          </div>

          <div className={styles.notificationList} role="list" aria-live="polite">
            {visibleNotifications.length === 0 ? (
              <div className={styles.emptyState}>
                <span className={styles.emptyIcon}><Bell size={20} /></span>
                <strong>{filter === 'unread' ? 'You’re all caught up' : 'No notifications yet'}</strong>
                <span>
                  {filter === 'unread'
                    ? 'New messages will appear here when they arrive.'
                    : 'Updates and study reminders will appear here.'}
                </span>
              </div>
            ) : (
              visibleNotifications.map((notification, index) => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  gradientId={`${gradientPrefix}-gradient-${index}`}
                  onRead={() => {
                    markRead(notification.id)
                    if (filter === 'unread') setFilter('all')
                  }}
                  onDelete={() => dismiss(notification.id)}
                />
              ))
            )}
          </div>
          <footer className={styles.panelFooter}>
            Messages stay here until you delete them.
          </footer>
        </section>
      )}
    </div>
  )
}

function NotificationCard({ notification, gradientId, onRead, onDelete }) {
  const [expanded, setExpanded] = useState(false)
  const message = notification.body || notification.message || 'You have a new update.'
  const title = notification.title || getNotificationTitle(notification.type)
  const timestamp = notification.created_at || notification.createdAt
  const parsedTimestamp = timestamp ? new Date(timestamp) : null
  const validTimestamp = parsedTimestamp && !Number.isNaN(parsedTimestamp.getTime())
    ? timestamp
    : null

  const toggleExpanded = () => {
    if (!expanded) onRead()
    setExpanded(current => !current)
  }

  return (
    <article
      role="listitem"
      className={`${styles.messageCard} ${notification.read ? styles.messageRead : styles.messageUnread}`}
    >
      <svg className={styles.notificationSvg} viewBox="0 0 380 80" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.04)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
          </linearGradient>
        </defs>
        <path
          d="M 0,40 C 0,0 0,0 40,0 L 340,0 C 380,0 380,0 380,40 C 380,80 380,80 340,80 L 40,80 C 0,80 0,80 0,40 Z"
          fill={`url(#${gradientId})`}
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="1"
          className={styles.notificationPath}
        />
      </svg>
      <div className={styles.messageContent}>
        <span className={styles.messageAvatar} aria-hidden="true">
          <Bell size={17} />
        </span>
        <div className={styles.messageBody}>
          <div className={styles.messageHeading}>
            <span className={styles.messageTitle}>{title}</span>
            {validTimestamp && <time className={styles.messageTime} dateTime={validTimestamp}>{timeAgo(validTimestamp)}</time>}
          </div>
          <p className={`${styles.messageText} ${expanded ? styles.messageTextExpanded : ''}`}>
            {message}
          </p>
          {expanded && (
            <div className={styles.messageDetails}>
              <span>{notification.type ? formatNotificationType(notification.type) : 'MindBridge update'}</span>
              {validTimestamp && <time dateTime={validTimestamp}>{parsedTimestamp.toLocaleString()}</time>}
            </div>
          )}
          <div className={styles.messageActions}>
            <button
              type="button"
              className={styles.readMoreButton}
              aria-expanded={expanded}
              onClick={toggleExpanded}
            >
              {expanded ? 'Show less' : 'Read more'}
            </button>
            {!notification.read && <span className={styles.unreadLabel}><span />Unread</span>}
          </div>
        </div>
        <button
          type="button"
          className={styles.deleteButton}
          aria-label={`Delete notification: ${title}`}
          title="Delete notification"
          onClick={onDelete}
        >
          <Trash2 size={15} />
        </button>
      </div>
    </article>
  )
}

function getNotificationTitle(type) {
  const titles = {
    success: 'Study progress',
    error: 'Attention needed',
    warning: 'Reminder',
    info: 'MindBridge update',
  }
  return titles[type] || 'MindBridge notification'
}

function formatNotificationType(type) {
  return String(type)
    .replaceAll('_', ' ')
    .replace(/\b\w/g, character => character.toUpperCase())
}
