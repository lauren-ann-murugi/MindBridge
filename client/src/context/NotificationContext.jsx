// 'use client'

// import { createContext, useContext, useState, useCallback } from 'react'

// const NotificationContext = createContext()

// export function NotificationProvider({ children }) {
//   const [notifications, setNotifications] = useState([])

//   const addNotification = useCallback((message, type = 'info', duration = 3000) => {
//     const id = Date.now()
//     const notification = { id, message, type }
    
//     setNotifications(prev => [...prev, notification])
    
//     if (duration > 0) {
//       setTimeout(() => {
//         removeNotification(id)
//       }, duration)
//     }
    
//     return id
//   }, [])

//   const removeNotification = useCallback((id) => {
//     setNotifications(prev => prev.filter(notif => notif.id !== id))
//   }, [])

//   const markAsRead = useCallback((id) => {
//     setNotifications(prev =>
//       prev.map(notif =>
//         notif.id === id ? { ...notif, read: true } : notif
//       )
//     )
//   }, [])

//   const clearAll = useCallback(() => {
//     setNotifications([])
//   }, [])

//   const value = {
//     notifications,
//     addNotification,
//     removeNotification,
//     markAsRead,
//     clearAll,
//   }

//   return (
//     <NotificationContext.Provider value={value}>
//       {children}
//       <NotificationDisplay />
//     </NotificationContext.Provider>
//   )
// }

// export function useNotification() {
//   const context = useContext(NotificationContext)
//   if (!context) {
//     throw new Error('useNotification must be used within NotificationProvider')
//   }
//   return context
// }

// function NotificationDisplay() {
//   const { notifications, removeNotification } = useNotification()

//   return (
//     <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 1000, display: 'flex', flexDirection: 'column', gap: 12 }}>
//       {notifications.map(notif => (
//         <div
//           key={notif.id}
//           style={{
//             background: notif.type === 'success' ? '#4ade80' : notif.type === 'error' ? '#f87171' : notif.type === 'warning' ? '#fbbf24' : '#60a5fa',
//             color: '#000',
//             padding: '12px 16px',
//             borderRadius: 8,
//             fontSize: '14px',
//             fontWeight: 500,
//             boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
//             animation: 'slideIn 0.3s ease-out',
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'center',
//             gap: 12,
//             minWidth: 300,
//           }}
//         >
//           <span>{notif.message}</span>
//           <button
//             onClick={() => removeNotification(notif.id)}
//             style={{
//               background: 'none',
//               border: 'none',
//               color: '#000',
//               cursor: 'pointer',
//               fontSize: '18px',
//               padding: 0,
//             }}
//           >
//             ×
//           </button>
//         </div>
//       ))}
//       <style>{`
//         @keyframes slideIn {
//           from {
//             transform: translateX(400px);
//             opacity: 0;
//           }
//           to {
//             transform: translateX(0);
//             opacity: 1;
//           }
//         }
//       `}</style>
//     </div>
//   )
// }





'use client'

import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'

const NotificationContext = createContext()

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([])
  const [toastNotifications, setToastNotifications] = useState([])
  const [historyLoaded, setHistoryLoaded] = useState(false)
  const notificationSoundEnabledRef = useRef(true)
  const notificationAudioRef = useRef(null)

  useEffect(() => {
    const syncNotificationSound = event => {
      const detail = event.detail || {}
      const enabled = detail.notificationPreferences?.notificationSound
        ?? detail.notification_preferences?.notificationSound
        ?? detail.notificationSound
      if (typeof enabled === 'boolean') {
        notificationSoundEnabledRef.current = enabled
      }
    }

    window.addEventListener('mindbridge:learning-preferences-updated', syncNotificationSound)
    window.addEventListener('mindbridge:study-progress', syncNotificationSound)
    return () => {
      window.removeEventListener('mindbridge:learning-preferences-updated', syncNotificationSound)
      window.removeEventListener('mindbridge:study-progress', syncNotificationSound)
    }
  }, [])

  useEffect(() => {
    let active = true
    const timeoutId = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem('mb-notification-history')
        if (saved) {
          const parsed = JSON.parse(saved)
          if (Array.isArray(parsed)) {
            setNotifications(parsed.filter(notification => (
              notification
              && (typeof notification.id === 'string' || typeof notification.id === 'number')
              && typeof (notification.message || notification.body) === 'string'
            )).slice(0, 100))
          }
        }
      } catch (error) {
        console.warn('Could not restore notification history:', error)
      } finally {
        if (active) setHistoryLoaded(true)
      }
    }, 0)
    return () => {
      active = false
      window.clearTimeout(timeoutId)
    }
  }, [])

  useEffect(() => {
    if (!historyLoaded) return
    try {
      window.localStorage.setItem(
        'mb-notification-history',
        JSON.stringify(notifications.slice(0, 100))
      )
    } catch (error) {
      console.warn('Could not save notification history:', error)
    }
  }, [historyLoaded, notifications])

  // 1. Calculate dynamic unread metrics for the bell component icon badge
  const unreadCount = notifications.filter(n => !n.read).length

  // 2. Dismiss/Remove item completely from array loop
  const dismiss = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
    setToastNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  const dismissToast = useCallback((id) => {
    setToastNotifications(prev => prev.filter(n => n.id !== id))
  }, [])

  const addNotification = useCallback((message, type = 'info', duration = 4000) => {
    const id = globalThis.crypto?.randomUUID?.()
      || `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const notification = { id, message, type, read: false, created_at: new Date().toISOString() }
    setNotifications(prev => [notification, ...prev].slice(0, 100))
    setToastNotifications(prev => [notification, ...prev].slice(0, 3))

    if (notificationSoundEnabledRef.current && typeof window !== 'undefined') {
      try {
        if (!notificationAudioRef.current) {
          notificationAudioRef.current = new window.Audio('/sounds/notificationcute_pop.mp3')
          notificationAudioRef.current.preload = 'auto'
          notificationAudioRef.current.volume = 0.55
        }
        notificationAudioRef.current.currentTime = 0
        notificationAudioRef.current.play().catch(error => {
          console.warn('Could not play the notification sound:', error)
        })
      } catch (error) {
        console.warn('Could not play the notification sound:', error)
      }
    }

    if (duration > 0) {
      setTimeout(() => {
        dismissToast(id)
      }, duration)
    }

    return id
  }, [dismissToast])

  // 3. Mark single element item message read state
  const markRead = useCallback((id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }, [])

  // 4. Mark all items read
  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  const clearAll = useCallback(() => {
    setNotifications([])
    setToastNotifications([])
  }, [])

  const value = {
    notifications,
    unreadCount,
    toastNotifications,
    addNotification,
    markRead,
    markAllRead,
    dismiss,
    dismissToast,
    clearAll,
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationDisplay />
    </NotificationContext.Provider>
  )
}

// Singular export name used everywhere to stay consistent
export function useNotification() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider')
  }
  return context
}

// Toast Display popup engine wrapper logic
function NotificationDisplay() {
  const { toastNotifications, dismissToast } = useNotification()

  return (
    <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 1000, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {toastNotifications.map(notif => (
        <div
          key={notif.id}
          style={{
            background: notif.type === 'success' ? '#4ade80' : notif.type === 'error' ? '#f87171' : notif.type === 'warning' ? '#fbbf24' : '#60a5fa',
            color: '#000',
            padding: '12px 16px',
            borderRadius: 8,
            fontSize: '14px',
            fontWeight: 500,
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
            animation: 'slideIn 0.3s ease-out',
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            gap: 12,
            minWidth: 300,
          }}
        >
          <span>{notif.message}</span>
          <button
            onClick={() => dismissToast(notif.id)}
            style={{
              background: 'none',
              border: 'none',
              color: '#000',
              cursor: 'pointer',
              fontSize: '18px',
              padding: 0,
            }}
          >
            ×
          </button>
        </div>
      ))}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(400px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  )
}