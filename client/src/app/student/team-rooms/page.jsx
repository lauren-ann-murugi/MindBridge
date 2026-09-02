
// 'use client'

// import { useState, useEffect } from 'react'
// import { Users, LogOut, ShieldAlert } from 'lucide-react'
// import ChatPanel from '@/components/teamrooms/ChatPanel'
// import Whiteboard from '@/components/teamrooms/Whiteboard'
// import LiveSession from '@/components/teamrooms/LiveSession'
// import RoomCard from '@/components/teamrooms/RoomCard'
// import MindBridgeSuggestion from '@/components/teamrooms/MindBridgeSuggestion'
// import TypingIndicator from '@/components/teamrooms/TypingIndicator'

// const MOCK_ROOMS = [
//   { id: 1, name: 'Web Development Masters', members: 12, online: 8, icon: '🌐' },
//   { id: 2, name: 'Advanced Algorithms', members: 6, online: 4, icon: '🔢' },
//   { id: 3, name: 'Database Design', members: 9, online: 5, icon: '🗄️' },
//   { id: 4, name: 'Python Fundamentals', members: 15, online: 10, icon: '🐍' },
// ]

// const MOCK_PARTICIPANTS = [
//   { id: 1, name: 'Sarah L.', initials: 'SL', online: true },
//   { id: 2, name: 'John M.', initials: 'JM', online: true },
//   { id: 3, name: 'Emma K.', initials: 'EK', online: false },
//   { id: 4, name: 'Alex R.', initials: 'AR', online: true },
// ]

// export default function TeamRooms() {
//   // Start with the first room default selected, allow null states upon leaving
//   const [activeRoom, setActiveRoom] = useState(MOCK_ROOMS[0])
//   const [showWhiteboard, setShowWhiteboard] = useState(false)
//   const [someoneTyping, setSomeoneTyping] = useState(false)

//   useEffect(() => {
//     // Only fire simulation timers if an active node is currently set
//     if (!activeRoom) {
//       setSomeoneTyping(false)
//       return
//     }

//     const typingTimer = setTimeout(() => {
//       setSomeoneTyping(true)
//     }, 2000)

//     return () => clearTimeout(typingTimer)
//   }, [activeRoom?.id]) // <-- FIXED: Tracking the primitive ID prevents shape mismatch errors when activeRoom becomes null

//   const handleLeaveRoom = () => {
//     setActiveRoom(null)
//     setShowWhiteboard(false)
//   }

//   return (
//     <div style={{ padding: '32px 28px', display: 'grid', gridTemplateColumns: '260px 1fr 280px', gap: 24, minHeight: 'calc(100vh - 56px)' }}>

//       {/* Left Sidebar - Rooms List (Always Interactive) */}
//       <div style={{ display: 'flex', flexDirection: 'column', background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, overflow: 'hidden' }}>
//           <h2 style={{ margin: 0, fontSize: 13, fontWeight: 600, color: '#fff', letterSpacing: '0.05em' }}>TEAM ROOMS</h2>
//         </div>
//         <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
//           {MOCK_ROOMS.map(room => (
//             <RoomCard
//               key={room.id}
//               room={room}
//               isActive={activeRoom?.id === room.id}
//               onClick={() => setActiveRoom(room)}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Conditional Layout Routing Module Based on Active State */}
//       {!activeRoom ? (
//         <>
//           {/* Unjoined Hub Centerpiece View State Layout */}
//           <div style={{ gridColumn: 'span 2', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', borderRadius: 14, border: '1px solid rgba(255,255,255,0.03)', padding: 40 }}>
//             <div style={{ textAlign: 'center', maxWidth: 400 }}>
//               <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', color: '#818cf8' }}>
//                 <ShieldAlert size={28} />
//               </div>
//               <h3 style={{ margin: '0 0 8px', fontSize: '16px', fontWeight: 600, color: '#fff' }}>No Active Workspace Session</h3>
//               <p style={{ margin: 0, fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
//                 You have disconnected from the studio ecosystem channels. Select an entry array from the left navigation panel to synchronize metrics and join your collaborative team.
//               </p>
//             </div>
//           </div>
//         </>
//       ) : (
//         <>
//           {/* Center Column - Active Chat & Whiteboard Matrix */}
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
//             <ChatPanel roomName={activeRoom.name} roomId={activeRoom.id} />
            
//             {showWhiteboard ? (
//               <Whiteboard />
//             ) : (
//               <div style={{ background: '#111', borderRadius: 12, border: '1px solid rgba(255,255,255,0.08)', padding: 16, minHeight: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
//                 onClick={() => setShowWhiteboard(true)}
//               >
//                 <div style={{ textAlign: 'center' }}>
//                   <div style={{ fontSize: 32, marginBottom: 10 }}>✏️</div>
//                   <p style={{ margin: '0 0 4px', color: '#fff', fontSize: 13, fontWeight: 500 }}>Open Project Canvas</p>
//                   <p style={{ margin: 0, color: 'rgba(255,255,255,0.4)', fontSize: 11 }}>Collaborate and sketch architectural traces</p>
//                 </div>
//               </div>
//             )}

//             {showWhiteboard && (
//               <button
//                 onClick={() => setShowWhiteboard(false)}
//                 style={{ background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: 8, padding: '10px', color: 'rgba(255,255,255,0.5)', fontSize: 11, cursor: 'pointer', fontWeight: 500 }}
//               >
//                 Collapse Canvas Engine
//               </button>
//             )}
//           </div>

//           {/* Right Sidebar - Participants & Context Analytics */}
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
//             <LiveSession />

//             {/* Live Participants Grid */}
//             <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
//               <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
//                 <Users size={15} style={{ color: 'rgba(255,255,255,0.5)' }} />
//                 <h3 style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#fff' }}>Participants ({activeRoom.online})</h3>
//               </div>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
//                 {MOCK_PARTICIPANTS.map(p => (
//                   <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'rgba(255,255,255,0.02)', borderRadius: 8, border: '1px solid rgba(255,255,255,0.03)' }}>
//                     <div style={{ position: 'relative' }}>
//                       <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 600, color: '#fff' }}>
//                         {p.initials}
//                       </div>
//                       {p.online && (
//                         <div style={{ position: 'absolute', bottom: 0, right: 0, width: 8, height: 8, borderRadius: '50%', background: '#4ade80', border: '2px solid #111' }} />
//                       )}
//                     </div>
//                     <div style={{ flex: 1 }}>
//                       <p style={{ margin: 0, fontSize: 12, fontWeight: 500, color: '#fff' }}>{p.name}</p>
//                       <p style={{ margin: 0, fontSize: 10, color: p.online ? '#4ade80' : 'rgba(255,255,255,0.3)' }}>
//                         {p.online ? 'Online' : 'Away'}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <MindBridgeSuggestion
//               suggestion={{
//                 title: 'Learning Hint',
//                 text: 'Map visual concept branches on the whiteboard workspace to align collaborative workflows structural logic pathways.',
//               }}
//             />

//             {/* Room Analytics Strip */}
//             <div style={{ background: 'rgba(0, 34, 68, 0.4)', border: '1px solid rgba(99, 102, 241, 0.15)', borderRadius: 14, padding: 14 }}>
//               <p style={{ margin: '0 0 10px', fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Room Manifest</p>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 11 }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.5)' }}>
//                   <span>Topic:</span>
//                   <span style={{ color: '#fff', fontWeight: 500 }}>Web Engineering</span>
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.5)' }}>
//                   <span>Status:</span>
//                   <span style={{ color: '#4ade80', fontWeight: 500 }}>Connected Stream</span>
//                 </div>
//               </div>
//             </div>

//             {/* Action Trigger - Terminate Connection */}
//             <button
//               onClick={handleLeaveRoom}
//               style={{
//                 width: '100%',
//                 background: 'rgba(248, 113, 113, 0.06)',
//                 border: '1px solid rgba(248, 113, 113, 0.15)',
//                 borderRadius: 8,
//                 padding: '11px',
//                 color: 'rgba(248, 113, 113, 0.8)',
//                 fontSize: 12,
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 gap: 6,
//                 transition: 'all 0.15s ease',
//                 fontWeight: 600,
//               }}
//               onMouseEnter={e => { e.currentTarget.style.background = 'rgba(248, 113, 113, 0.15)' }}
//               onMouseLeave={e => { e.currentTarget.style.background = 'rgba(248, 113, 113, 0.06)' }}
//             >
//               <LogOut size={13} /> Leave Room
//             </button>
//           </div>
//         </>
//       )}

//       {/* Floating System Real-time Input Monitor Stack */}
//       {someoneTyping && activeRoom && (
//         <div style={{ position: 'fixed', bottom: 24, left: 300, zIndex: 100 }}>
//           <TypingIndicator author="Emma K." />
//         </div>
//       )}
//     </div>
//   )
// }





// 'use client'

// import { useEffect, useMemo, useState } from 'react'
// import {
//   Users,
//   LogOut,
//   ShieldAlert,
//   Lock,
//   Search,
//   User,
//   BookOpen,
//   ArrowRight,
//   Clock,
//   MessageCircle,
//   Video,
//   Pencil,
//   CheckCircle2,
//   UserPlus,
//   X,
// } from 'lucide-react'

// import ChatPanel from '@/components/teamrooms/ChatPanel'
// import Whiteboard from '@/components/teamrooms/Whiteboard'
// import LiveSession from '@/components/teamrooms/LiveSession'
// import TypingIndicator from '@/components/teamrooms/TypingIndicator'

// /*
// |--------------------------------------------------------------------------
// | TeamRooms
// |--------------------------------------------------------------------------
// |
// | IMPORTANT:
// | - No MOCK_ROOMS
// | - No MOCK_PARTICIPANTS
// | - Rooms are loaded from:
// |       localStorage.getItem('custom_study_sessions')
// |
// | The New Session page already stores:
// |   id
// |   title
// |   host
// |   course
// |   capacity
// |   access
// |   participants
// |   pendingRequests
// |   activeUsers
// |   inviteCode
// |   link
// |
// |--------------------------------------------------------------------------
// */

// export default function TeamRooms() {
//   const [rooms, setRooms] = useState([])
//   const [activeRoom, setActiveRoom] = useState(null)
//   const [showWhiteboard, setShowWhiteboard] = useState(false)
//   const [someoneTyping, setSomeoneTyping] = useState(false)

//   const [searchQuery, setSearchQuery] = useState('')

//   const [currentUser, setCurrentUser] = useState(null)

//   const [requestModal, setRequestModal] = useState({
//     open: false,
//     room: null,
//   })

//   const [requestMessage, setRequestMessage] = useState('')

//   /*
//   |--------------------------------------------------------------------------
//   | Load current user
//   |--------------------------------------------------------------------------
//   |
//   | We try several common localStorage keys without changing your
//   | existing authentication system.
//   |
//   */
//   useEffect(() => {
//     if (typeof window === 'undefined') return

//     const possibleKeys = [
//       'current_user',
//       'currentUser',
//       'user',
//       'profile',
//       'logged_in_user',
//       'auth_user',
//     ]

//     let foundUser = null

//     for (const key of possibleKeys) {
//       try {
//         const stored = localStorage.getItem(key)

//         if (!stored) continue

//         const parsed = JSON.parse(stored)

//         if (parsed) {
//           foundUser = parsed
//           break
//         }
//       } catch {
//         // Ignore invalid localStorage values
//       }
//     }

//     setCurrentUser(foundUser)
//   }, [])

//   /*
//   |--------------------------------------------------------------------------
//   | Load Team Rooms
//   |--------------------------------------------------------------------------
//   */
//   const loadRooms = () => {
//     if (typeof window === 'undefined') return

//     try {
//       const storedRooms = JSON.parse(
//         localStorage.getItem('custom_study_sessions') || '[]'
//       )

//       if (Array.isArray(storedRooms)) {
//         setRooms(storedRooms)
//       } else {
//         setRooms([])
//       }
//     } catch (error) {
//       console.error('Failed to load Team Rooms:', error)
//       setRooms([])
//     }
//   }

//   useEffect(() => {
//     loadRooms()

//     /*
//     |--------------------------------------------------------------------------
//     | Listen for changes from other tabs/windows
//     |--------------------------------------------------------------------------
//     */
//     const handleStorageChange = (event) => {
//       if (event.key === 'custom_study_sessions') {
//         loadRooms()
//       }
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | Custom event allows the current tab to refresh immediately
//     |--------------------------------------------------------------------------
//     */
//     const handleRoomsUpdated = () => {
//       loadRooms()
//     }

//     window.addEventListener('storage', handleStorageChange)
//     window.addEventListener('teamRoomsUpdated', handleRoomsUpdated)

//     return () => {
//       window.removeEventListener('storage', handleStorageChange)
//       window.removeEventListener('teamRoomsUpdated', handleRoomsUpdated)
//     }
//   }, [])

//   /*
//   |--------------------------------------------------------------------------
//   | Refresh rooms periodically
//   |--------------------------------------------------------------------------
//   |
//   | This helps when another part of the application creates/updates
//   | a Team Room without navigating away.
//   |
//   */
//   useEffect(() => {
//     const interval = setInterval(() => {
//       loadRooms()
//     }, 1500)

//     return () => clearInterval(interval)
//   }, [])

//   /*
//   |--------------------------------------------------------------------------
//   | Typing indicator
//   |--------------------------------------------------------------------------
//   */
//   useEffect(() => {
//     if (!activeRoom) {
//       setSomeoneTyping(false)
//       return
//     }

//     setSomeoneTyping(false)

//     const typingTimer = setTimeout(() => {
//       /*
//        * Do not create fake participants here.
//        * We only use the typing indicator if the active room actually
//        * has participants.
//        */
//       if (getRoomParticipants(activeRoom).length > 0) {
//         setSomeoneTyping(true)
//       }
//     }, 2000)

//     return () => clearTimeout(typingTimer)
//   }, [activeRoom?.id])

//   /*
//   |--------------------------------------------------------------------------
//   | Current user helpers
//   |--------------------------------------------------------------------------
//   */

//   const getCurrentUserName = () => {
//     if (!currentUser) return ''

//     return (
//       currentUser.name ||
//       currentUser.fullName ||
//       currentUser.username ||
//       currentUser.displayName ||
//       ''
//     )
//   }

//   const getCurrentUserId = () => {
//     if (!currentUser) return null

//     return (
//       currentUser.id ||
//       currentUser.userId ||
//       currentUser._id ||
//       null
//     )
//   }

//   const getCurrentUserEmail = () => {
//     if (!currentUser) return ''

//     return currentUser.email || ''
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Participant helpers
//   |--------------------------------------------------------------------------
//   */

//   const getRoomParticipants = (room) => {
//     if (!room) return []

//     if (Array.isArray(room.participants)) {
//       return room.participants
//     }

//     return []
//   }

//   const participantMatchesCurrentUser = (participant) => {
//     if (!participant || !currentUser) return false

//     const currentId = getCurrentUserId()
//     const currentEmail = getCurrentUserEmail()
//     const currentName = getCurrentUserName()

//     if (
//       currentId &&
//       participant.id &&
//       String(participant.id) === String(currentId)
//     ) {
//       return true
//     }

//     if (
//       currentEmail &&
//       participant.email &&
//       participant.email.toLowerCase() === currentEmail.toLowerCase()
//     ) {
//       return true
//     }

//     if (
//       currentName &&
//       participant.name &&
//       participant.name.toLowerCase() === currentName.toLowerCase()
//     ) {
//       return true
//     }

//     return false
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Check whether current user is host
//   |--------------------------------------------------------------------------
//   */
//   const isHost = (room) => {
//     if (!room) return false

//     const currentName = getCurrentUserName()
//     const currentEmail = getCurrentUserEmail()

//     if (
//       currentName &&
//       room.host &&
//       String(room.host).toLowerCase() === currentName.toLowerCase()
//     ) {
//       return true
//     }

//     if (
//       currentEmail &&
//       room.hostEmail &&
//       String(room.hostEmail).toLowerCase() === currentEmail.toLowerCase()
//     ) {
//       return true
//     }

//     return false
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Get actual room member count
//   |--------------------------------------------------------------------------
//   |
//   | We prefer activeUsers if it exists.
//   |
//   | If activeUsers is not available, we use participants.
//   |
//   */
//   const getActiveCount = (room) => {
//     if (!room) return 0

//     const capacity = Number(room.capacity) || 0

//     let count = 0

//     if (
//       typeof room.activeUsers === 'number' &&
//       Number.isFinite(room.activeUsers)
//     ) {
//       count = room.activeUsers
//     } else if (Array.isArray(room.participants)) {
//       count = room.participants.length
//     }

//     /*
//      * Never allow the displayed count to exceed capacity.
//      */
//     if (capacity > 0) {
//       count = Math.min(count, capacity)
//     }

//     return Math.max(0, count)
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Access label
//   |--------------------------------------------------------------------------
//   */
//   const getAccessLabel = (access) => {
//     if (access === 'Invite') return 'Invite Only'
//     if (access === 'Link') return 'Link Only'
//     if (access === 'Listed') return 'Listed'

//     return access || 'Listed'
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Access description
//   |--------------------------------------------------------------------------
//   */
//   const getAccessDescription = (access) => {
//     if (access === 'Invite') {
//       return 'Host approval required'
//     }

//     if (access === 'Link') {
//       return 'Anyone with the link'
//     }

//     if (access === 'Listed') {
//       return 'Open to students'
//     }

//     return 'Access controlled'
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Room icon
//   |--------------------------------------------------------------------------
//   */
//   const getRoomIcon = (room) => {
//     const title = String(room?.title || '').toLowerCase()
//     const course = String(room?.course || '').toLowerCase()

//     if (
//       title.includes('code') ||
//       title.includes('program') ||
//       course.includes('computer') ||
//       course.includes('program')
//     ) {
//       return '💻'
//     }

//     if (
//       title.includes('database') ||
//       course.includes('database')
//     ) {
//       return '🗄️'
//     }

//     if (
//       title.includes('python') ||
//       course.includes('python')
//     ) {
//       return '🐍'
//     }

//     if (
//       title.includes('design') ||
//       course.includes('design')
//     ) {
//       return '📐'
//     }

//     return '👥'
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Filter rooms
//   |--------------------------------------------------------------------------
//   */
//   const filteredRooms = useMemo(() => {
//     const query = searchQuery.trim().toLowerCase()

//     if (!query) return rooms

//     return rooms.filter((room) => {
//       const title = String(room?.title || '').toLowerCase()
//       const course = String(room?.course || '').toLowerCase()
//       const host = String(room?.host || '').toLowerCase()
//       const access = String(room?.access || '').toLowerCase()

//       return (
//         title.includes(query) ||
//         course.includes(query) ||
//         host.includes(query) ||
//         access.includes(query)
//       )
//     })
//   }, [rooms, searchQuery])

//   /*
//   |--------------------------------------------------------------------------
//   | Enter room
//   |--------------------------------------------------------------------------
//   */
//   const enterRoom = (room) => {
//     if (!room) return

//     setActiveRoom(room)
//     setShowWhiteboard(false)
//     setSomeoneTyping(false)
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Request access to Invite Only room
//   |--------------------------------------------------------------------------
//   */
//   const requestRoomAccess = (room) => {
//     if (!room) return

//     /*
//      * Host can enter immediately.
//      */
//     if (isHost(room)) {
//       enterRoom(room)
//       return
//     }

//     /*
//      * A user already explicitly invited to the room can enter.
//      */
//     const participants = getRoomParticipants(room)

//     const alreadyInvited = participants.some((participant) =>
//       participantMatchesCurrentUser(participant)
//     )

//     if (alreadyInvited) {
//       enterRoom(room)
//       return
//     }

//     /*
//      * Capacity check.
//      */
//     const activeCount = getActiveCount(room)
//     const capacity = Number(room.capacity) || 0

//     if (capacity > 0 && activeCount >= capacity) {
//       alert('This Team Room is currently full.')
//       return
//     }

//     /*
//      * Check whether this user already has a pending request.
//      */
//     const pendingRequests = Array.isArray(room.pendingRequests)
//       ? room.pendingRequests
//       : []

//     const alreadyPending = pendingRequests.some((request) => {
//       if (!currentUser) return false

//       if (
//         request.id &&
//         getCurrentUserId() &&
//         String(request.id) === String(getCurrentUserId())
//       ) {
//         return true
//       }

//       if (
//         request.email &&
//         getCurrentUserEmail() &&
//         request.email.toLowerCase() === getCurrentUserEmail().toLowerCase()
//       ) {
//         return true
//       }

//       return (
//         request.name &&
//         getCurrentUserName() &&
//         request.name.toLowerCase() === getCurrentUserName().toLowerCase()
//       )
//     })

//     if (alreadyPending) {
//       alert('Your access request is already waiting for the host.')
//       return
//     }

//     /*
//      * Open request modal.
//      */
//     setRequestMessage('')
//     setRequestModal({
//       open: true,
//       room,
//     })
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Confirm access request
//   |--------------------------------------------------------------------------
//   */
//   const confirmAccessRequest = () => {
//     const room = requestModal.room

//     if (!room) return

//     const userName = getCurrentUserName()
//     const userId = getCurrentUserId()
//     const userEmail = getCurrentUserEmail()

//     if (!userName && !userEmail) {
//       alert(
//         'We could not identify your account. Please make sure you are logged in before requesting access.'
//       )
//       return
//     }

//     try {
//       const existingRooms = JSON.parse(
//         localStorage.getItem('custom_study_sessions') || '[]'
//       )

//       const updatedRooms = existingRooms.map((storedRoom) => {
//         if (String(storedRoom.id) !== String(room.id)) {
//           return storedRoom
//         }

//         const pendingRequests = Array.isArray(storedRoom.pendingRequests)
//           ? [...storedRoom.pendingRequests]
//           : []

//         pendingRequests.push({
//           id: userId || `request-${Date.now()}`,
//           name: userName || 'Student',
//           email: userEmail || '',
//           message: requestMessage.trim(),
//           requestedAt: new Date().toISOString(),
//           status: 'pending',
//         })

//         return {
//           ...storedRoom,
//           pendingRequests,
//         }
//       })

//       localStorage.setItem(
//         'custom_study_sessions',
//         JSON.stringify(updatedRooms)
//       )

//       setRooms(updatedRooms)

//       setRequestModal({
//         open: false,
//         room: null,
//       })

//       setRequestMessage('')

//       alert(
//         'Access request sent. The host must approve your request before you can enter this Team Room.'
//       )
//     } catch (error) {
//       console.error('Failed to request Team Room access:', error)
//       alert('Unable to send the access request. Please try again.')
//     }
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Handle room selection
//   |--------------------------------------------------------------------------
//   */
//   const handleRoomSelect = (room) => {
//     if (!room) return

//     if (room.access === 'Invite') {
//       requestRoomAccess(room)
//       return
//     }

//     enterRoom(room)
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Leave room
//   |--------------------------------------------------------------------------
//   */
//   const handleLeaveRoom = () => {
//     setActiveRoom(null)
//     setShowWhiteboard(false)
//     setSomeoneTyping(false)

//     /*
//      * Refresh room information when returning to the grid.
//      */
//     loadRooms()
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Render empty state
//   |--------------------------------------------------------------------------
//   */
//   const renderEmptyRooms = () => {
//     return (
//       <div
//         style={{
//           minHeight: 'calc(100vh - 150px)',
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'center',
//           border: '1px solid rgba(255,255,255,0.07)',
//           borderRadius: 20,
//           background:
//             'linear-gradient(145deg, rgba(17,17,22,0.95), rgba(7,7,10,0.98))',
//           padding: 40,
//         }}
//       >
//         <div
//           style={{
//             width: '100%',
//             maxWidth: 460,
//             textAlign: 'center',
//           }}
//         >
//           <div
//             style={{
//               width: 72,
//               height: 72,
//               margin: '0 auto 22px',
//               borderRadius: 20,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               background: 'rgba(124,58,237,0.08)',
//               border: '1px solid rgba(124,58,237,0.22)',
//               color: '#a78bfa',
//             }}
//           >
//             <Users size={30} />
//           </div>

//           <h2
//             style={{
//               margin: '0 0 10px',
//               color: '#fff',
//               fontSize: 20,
//               fontWeight: 700,
//             }}
//           >
//             No Team Rooms Yet
//           </h2>

//           <p
//             style={{
//               margin: '0 auto',
//               maxWidth: 380,
//               color: 'rgba(255,255,255,0.42)',
//               fontSize: 13,
//               lineHeight: 1.7,
//             }}
//           >
//             Team Rooms created through Start New Session will appear here.
//             Create a room and invite your classmates to collaborate.
//           </p>
//         </div>
//       </div>
//     )
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Room Grid
//   |--------------------------------------------------------------------------
//   */
//   const renderRoomGrid = () => {
//     if (filteredRooms.length === 0) {
//       if (rooms.length === 0) {
//         return renderEmptyRooms()
//       }

//       return (
//         <div
//           style={{
//             minHeight: 420,
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             border: '1px solid rgba(255,255,255,0.07)',
//             borderRadius: 20,
//             background: '#0d0d10',
//           }}
//         >
//           <div style={{ textAlign: 'center' }}>
//             <Search
//               size={28}
//               style={{
//                 color: 'rgba(255,255,255,0.3)',
//                 margin: '0 auto 14px',
//               }}
//             />

//             <h3
//               style={{
//                 margin: '0 0 6px',
//                 color: '#fff',
//                 fontSize: 16,
//               }}
//             >
//               No rooms found
//             </h3>

//             <p
//               style={{
//                 margin: 0,
//                 color: 'rgba(255,255,255,0.38)',
//                 fontSize: 12,
//               }}
//             >
//               Try another room name, course, or host.
//             </p>
//           </div>
//         </div>
//       )
//     }

//     return (
//       <div
//         style={{
//           display: 'grid',
//           gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
//           gap: 18,
//           alignItems: 'stretch',
//         }}
//       >
//         {filteredRooms.map((room) => {
//           const activeCount = getActiveCount(room)
//           const capacity = Number(room.capacity) || 0

//           const isFull =
//             capacity > 0 && activeCount >= capacity

//           const inviteOnly = room.access === 'Invite'

//           const hostRoom = isHost(room)

//           return (
//             <div
//               key={room.id}
//               style={{
//   minHeight: 250,
//   display: 'flex',
//   flexDirection: 'column',
//   justifyContent: 'space-between',

//   background: '#111114',

//   border: '1px solid rgba(255,255,255,0.16)',

//   borderRadius: 18,
//   padding: 22,

//   boxShadow: '0 12px 30px rgba(0,0,0,0.12)',

//   transition:
//     'transform 160ms ease, border-color 160ms ease, background 160ms ease',
// }}
              
//               onMouseEnter={(event) => {
//                 event.currentTarget.style.transform = 'translateY(-2px)'

//                 event.currentTarget.style.borderColor = inviteOnly
//                   ? 'rgba(59,130,246,0.55)'
//                   : 'rgba(255,255,255,0.18)'
//               }}
//               onMouseLeave={(event) => {
//                 event.currentTarget.style.transform = 'translateY(0)'

//                 event.currentTarget.style.borderColor = inviteOnly
//                   ? 'rgba(59,130,246,0.35)'
//                   : 'rgba(255,255,255,0.09)'
//               }}
//             >
//               {/* -------------------------------------------------------- */}
//               {/* Room Header                                               */}
//               {/* -------------------------------------------------------- */}

//               <div>
//                 <div
//                   style={{
//                     display: 'flex',
//                     alignItems: 'flex-start',
//                     justifyContent: 'space-between',
//                     gap: 14,
//                   }}
//                 >
//                   <div
//                     style={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       gap: 12,
//                       minWidth: 0,
//                     }}
//                   >
//                     <div
//                       style={{
//                         width: 42,
//                         height: 42,
//                         flexShrink: 0,
//                         borderRadius: 12,
//                         display: 'flex',
//                         alignItems: 'center',
//                         justifyContent: 'center',
//                         background: inviteOnly
//                           ? 'rgba(59,130,246,0.10)'
//                           : 'rgba(124,58,237,0.10)',
//                         border: inviteOnly
//                           ? '1px solid rgba(59,130,246,0.18)'
//                           : '1px solid rgba(124,58,237,0.18)',
//                         fontSize: 19,
//                       }}
//                     >
//                       {inviteOnly ? (
//                         <Lock size={19} style={{ color: '#60a5fa' }} />
//                       ) : (
//                         getRoomIcon(room)
//                       )}
//                     </div>

//                     <div
//                       style={{
//                         minWidth: 0,
//                       }}
//                     >
//                       <h2
//                         style={{
//                           margin: 0,
//                           color: '#fff',
//                           fontSize: 16,
//                           fontWeight: 700,
//                           lineHeight: 1.35,
//                           overflow: 'hidden',
//                           textOverflow: 'ellipsis',
//                           whiteSpace: 'nowrap',
//                         }}
//                         title={room.title}
//                       >
//                         {room.title || 'Untitled Team Room'}
//                       </h2>

//                       <p
//                         style={{
//                           margin: '5px 0 0',
//                           color: 'rgba(255,255,255,0.42)',
//                           fontSize: 11,
//                         }}
//                       >
//                         Collaborative Team Room
//                       </p>
//                     </div>
//                   </div>

//                   {/* Access badge */}
//                   <div
//                     style={{
//                       flexShrink: 0,
//                       display: 'inline-flex',
//                       alignItems: 'center',
//                       gap: 5,
//                       padding: '5px 8px',
//                       borderRadius: 7,
//                       background: inviteOnly
//                         ? 'rgba(124,58,237,0.12)'
//                         : 'rgba(255,255,255,0.05)',
//                       border: inviteOnly
//                         ? '1px solid rgba(124,58,237,0.22)'
//                         : '1px solid rgba(255,255,255,0.07)',
//                       color: inviteOnly
//                         ? '#c4b5fd'
//                         : 'rgba(255,255,255,0.58)',
//                       fontSize: 9,
//                       fontWeight: 700,
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.04em',
//                     }}
//                   >
//                     {inviteOnly && <Lock size={10} />}

//                     {getAccessLabel(room.access)}
//                   </div>
//                 </div>

//                 {/* ------------------------------------------------------ */}
//                 {/* Room Information                                        */}
//                 {/* ------------------------------------------------------ */}

//                 <div
//                   style={{
//                     marginTop: 24,
//                     display: 'flex',
//                     flexDirection: 'column',
//                     gap: 12,
//                   }}
//                 >
//                   {/* Host */}
//                   <div
//                     style={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'space-between',
//                       gap: 15,
//                     }}
//                   >
//                     <div
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: 8,
//                         color: 'rgba(255,255,255,0.38)',
//                         fontSize: 11,
//                       }}
//                     >
//                       <User size={13} />

//                       <span>Host</span>
//                     </div>

//                     <span
//                       style={{
//                         color: '#fff',
//                         fontSize: 11,
//                         fontWeight: 600,
//                         textAlign: 'right',
//                       }}
//                     >
//                       {room.host || 'Unknown Host'}
//                     </span>
//                   </div>

//                   {/* Course */}
//                   <div
//                     style={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'space-between',
//                       gap: 15,
//                     }}
//                   >
//                     <div
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: 8,
//                         color: 'rgba(255,255,255,0.38)',
//                         fontSize: 11,
//                       }}
//                     >
//                       <BookOpen size={13} />

//                       <span>Course</span>
//                     </div>

//                     <span
//                       style={{
//                         color: '#fff',
//                         fontSize: 11,
//                         fontWeight: 600,
//                         textAlign: 'right',
//                         maxWidth: '62%',
//                         overflow: 'hidden',
//                         textOverflow: 'ellipsis',
//                         whiteSpace: 'nowrap',
//                       }}
//                       title={room.course}
//                     >
//                       {room.course || 'General Study'}
//                     </span>
//                   </div>

//                   {/* Access */}
//                   <div
//                     style={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'space-between',
//                       gap: 15,
//                     }}
//                   >
//                     <div
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: 8,
//                         color: 'rgba(255,255,255,0.38)',
//                         fontSize: 11,
//                       }}
//                     >
//                       <ShieldAlert size={13} />

//                       <span>Admission</span>
//                     </div>

//                     <span
//                       style={{
//                         color: inviteOnly
//                           ? '#93c5fd'
//                           : 'rgba(255,255,255,0.72)',
//                         fontSize: 11,
//                         fontWeight: 600,
//                       }}
//                     >
//                       {getAccessDescription(room.access)}
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* -------------------------------------------------------- */}
//               {/* Room Footer                                               */}
//               {/* -------------------------------------------------------- */}

//               <div
//                 style={{
//                   marginTop: 22,
//                   paddingTop: 16,
//                   borderTop: '1px solid rgba(255,255,255,0.07)',
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   gap: 12,
//                 }}
//               >
//                 {/* Capacity */}
//                 <div>
//                   <div
//                     style={{
//                       display: 'flex',
//                       alignItems: 'baseline',
//                       gap: 4,
//                     }}
//                   >
//                     <span
//                       style={{
//                         color: isFull ? '#fca5a5' : '#fff',
//                         fontSize: 14,
//                         fontWeight: 700,
//                       }}
//                     >
//                       {activeCount}
//                     </span>

//                     <span
//                       style={{
//                         color: 'rgba(255,255,255,0.38)',
//                         fontSize: 13,
//                         fontWeight: 500,
//                       }}
//                     >
//                       /
//                     </span>

//                     <span
//                       style={{
//                         color: 'rgba(255,255,255,0.5)',
//                         fontSize: 13,
//                         fontWeight: 600,
//                       }}
//                     >
//                       {capacity || '—'}
//                     </span>
//                   </div>

//                   <p
//                     style={{
//                       margin: '3px 0 0',
//                       color: 'rgba(255,255,255,0.32)',
//                       fontSize: 9,
//                     }}
//                   >
//                     {isFull ? 'Room full' : 'Current participants'}
//                   </p>
//                 </div>

//                 {/* Join button */}
//                 <button
//                   type="button"
//                   onClick={() => handleRoomSelect(room)}
//                   disabled={isFull && !hostRoom}
//                   style={{
//                     minWidth: 118,
//                     height: 40,
//                     padding: '0 15px',
//                     border: 'none',
//                     borderRadius: 10,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     gap: 7,
//                     cursor:
//                       isFull && !hostRoom
//                         ? 'not-allowed'
//                         : 'pointer',
//                     background:
//                       isFull && !hostRoom
//                         ? 'rgba(255,255,255,0.08)'
//                         : inviteOnly
//                         ? '#1476d4'
//                         : '#1476d4',
//                     color:
//                       isFull && !hostRoom
//                         ? 'rgba(255,255,255,0.35)'
//                         : '#fff',
//                     fontSize: 11,
//                     fontWeight: 700,
//                     transition: 'all 150ms ease',
//                     opacity:
//                       isFull && !hostRoom
//                         ? 0.7
//                         : 1,
//                   }}
//                   onMouseEnter={(event) => {
//                     if (isFull && !hostRoom) return

//                     event.currentTarget.style.background = '#1983e6'
//                     event.currentTarget.style.transform =
//                       'translateY(-1px)'
//                   }}
//                   onMouseLeave={(event) => {
//                     if (isFull && !hostRoom) return

//                     event.currentTarget.style.background = '#1476d4'
//                     event.currentTarget.style.transform =
//                       'translateY(0)'
//                   }}
//                 >
//                   {inviteOnly ? (
//                     <Lock size={13} />
//                   ) : (
//                     <ArrowRight size={13} />
//                   )}

//                   {isFull && !hostRoom
//                     ? 'Room Full'
//                     : inviteOnly
//                     ? 'Request Access'
//                     : 'Join Room'}
//                 </button>
//               </div>
//             </div>
//           )
//         })}
//       </div>
//     )
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | ROOM GRID VIEW
//   |--------------------------------------------------------------------------
//   */
//   if (!activeRoom) {
//     return (
//       <div
//         style={{
//           width: '100%',
//           minHeight: 'calc(100vh - 56px)',
//           padding: '28px',
//           boxSizing: 'border-box',
//           background: '#07070a',
//           color: '#fff',
//         }}
//       >
//         {/* -------------------------------------------------------------- */}
//         {/* Page Header                                                     */}
//         {/* -------------------------------------------------------------- */}

//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'flex-end',
//             justifyContent: 'space-between',
//             gap: 20,
//             marginBottom: 24,
//             flexWrap: 'wrap',
//           }}
//         >
//           <div>
//             <div
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: 10,
//                 marginBottom: 7,
//               }}
//             >
//               <Users
//                 size={19}
//                 style={{
//                   color: '#a78bfa',
//                 }}
//               />

//               <span
//                 style={{
//                   color: 'rgba(255,255,255,0.42)',
//                   fontSize: 10,
//                   fontWeight: 700,
//                   textTransform: 'uppercase',
//                   letterSpacing: '0.12em',
//                 }}
//               >
//                 Collaborative Learning
//               </span>
//             </div>

//             <h1
//               style={{
//                 margin: 0,
//                 color: '#fff',
//                 fontSize: 27,
//                 fontWeight: 700,
//                 letterSpacing: '-0.025em',
//               }}
//             >
//               Team Rooms
//             </h1>

//             <p
//               style={{
//                 margin: '7px 0 0',
//                 color: 'rgba(255,255,255,0.38)',
//                 fontSize: 12,
//               }}
//             >
//               Join a collaborative study room or request access to an
//               invite-only room.
//             </p>
//           </div>

//           {/* ------------------------------------------------------------ */}
//           {/* Search                                                        */}
//           {/* ------------------------------------------------------------ */}

//           {rooms.length > 0 && (
//             <div
//               style={{
//                 position: 'relative',
//                 width: 260,
//                 maxWidth: '100%',
//               }}
//             >
//               <Search
//                 size={14}
//                 style={{
//                   position: 'absolute',
//                   left: 13,
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   color: 'rgba(255,255,255,0.3)',
//                 }}
//               />

//               <input
//                 type="text"
//                 value={searchQuery}
//                 onChange={(event) =>
//                   setSearchQuery(event.target.value)
//                 }
//                 placeholder="Search rooms..."
//                 style={{
//                   width: '100%',
//                   height: 40,
//                   boxSizing: 'border-box',
//                   padding: '0 14px 0 37px',
//                   borderRadius: 11,
//                   outline: 'none',
//                   background: '#111114',
//                   border: '1px solid rgba(255,255,255,0.09)',
//                   color: '#fff',
//                   fontSize: 11,
//                 }}
//               />
//             </div>
//           )}
//         </div>

//         {/* -------------------------------------------------------------- */}
//         {/* Room Count                                                      */}
//         {/* -------------------------------------------------------------- */}

//         {rooms.length > 0 && (
//           <div
//             style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: 8,
//               marginBottom: 16,
//               color: 'rgba(255,255,255,0.38)',
//               fontSize: 10,
//               fontWeight: 600,
//             }}
//           >
//             <span
//               style={{
//                 width: 7,
//                 height: 7,
//                 borderRadius: '50%',
//                 background: '#4ade80',
//               }}
//             />

//             {filteredRooms.length}{' '}
//             {filteredRooms.length === 1 ? 'room' : 'rooms'} available
//           </div>
//         )}

//         {/* -------------------------------------------------------------- */}
//         {/* Actual Rooms                                                    */}
//         {/* -------------------------------------------------------------- */}

//         {renderRoomGrid()}

//         {/* -------------------------------------------------------------- */}
//         {/* Access Request Modal                                            */}
//         {/* -------------------------------------------------------------- */}

//         {requestModal.open && requestModal.room && (
//           <div
//             style={{
//               position: 'fixed',
//               inset: 0,
//               zIndex: 100,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               padding: 20,
//               background: 'rgba(0,0,0,0.78)',
//               backdropFilter: 'blur(8px)',
//             }}
//           >
//             <div
//               style={{
//                 width: '100%',
//                 maxWidth: 450,
//                 background: '#111116',
//                 border: '1px solid rgba(255,255,255,0.10)',
//                 borderRadius: 18,
//                 overflow: 'hidden',
//                 boxShadow: '0 25px 70px rgba(0,0,0,0.55)',
//               }}
//             >
//               {/* Modal Header */}
//               <div
//                 style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'space-between',
//                   padding: '19px 20px',
//                   borderBottom: '1px solid rgba(255,255,255,0.07)',
//                 }}
//               >
//                 <div
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: 11,
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: 38,
//                       height: 38,
//                       borderRadius: 11,
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       background: 'rgba(59,130,246,0.10)',
//                       border: '1px solid rgba(59,130,246,0.18)',
//                     }}
//                   >
//                     <Lock
//                       size={17}
//                       style={{ color: '#60a5fa' }}
//                     />
//                   </div>

//                   <div>
//                     <h2
//                       style={{
//                         margin: 0,
//                         color: '#fff',
//                         fontSize: 14,
//                         fontWeight: 700,
//                       }}
//                     >
//                       Request Room Access
//                     </h2>

//                     <p
//                       style={{
//                         margin: '4px 0 0',
//                         color: 'rgba(255,255,255,0.38)',
//                         fontSize: 10,
//                       }}
//                     >
//                       Host approval is required
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() =>
//                     setRequestModal({
//                       open: false,
//                       room: null,
//                     })
//                   }
//                   style={{
//                     width: 32,
//                     height: 32,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     border: 'none',
//                     borderRadius: 8,
//                     background: 'rgba(255,255,255,0.05)',
//                     color: 'rgba(255,255,255,0.45)',
//                     cursor: 'pointer',
//                   }}
//                 >
//                   <X size={15} />
//                 </button>
//               </div>

//               {/* Modal Body */}
//               <div
//                 style={{
//                   padding: 20,
//                 }}
//               >
//                 <div
//                   style={{
//                     padding: 14,
//                     borderRadius: 12,
//                     background: 'rgba(255,255,255,0.035)',
//                     border: '1px solid rgba(255,255,255,0.06)',
//                     marginBottom: 18,
//                   }}
//                 >
//                   <p
//                     style={{
//                       margin: '0 0 5px',
//                       color: 'rgba(255,255,255,0.35)',
//                       fontSize: 9,
//                       textTransform: 'uppercase',
//                       letterSpacing: '0.08em',
//                     }}
//                   >
//                     Team Room
//                   </p>

//                   <p
//                     style={{
//                       margin: 0,
//                       color: '#fff',
//                       fontSize: 14,
//                       fontWeight: 700,
//                     }}
//                   >
//                     {requestModal.room.title}
//                   </p>

//                   <div
//                     style={{
//                       display: 'flex',
//                       gap: 18,
//                       marginTop: 10,
//                       flexWrap: 'wrap',
//                     }}
//                   >
//                     <span
//                       style={{
//                         color: 'rgba(255,255,255,0.45)',
//                         fontSize: 10,
//                       }}
//                     >
//                       Host:{' '}
//                       <strong style={{ color: '#fff' }}>
//                         {requestModal.room.host || 'Unknown'}
//                       </strong>
//                     </span>

//                     <span
//                       style={{
//                         color: 'rgba(255,255,255,0.45)',
//                         fontSize: 10,
//                       }}
//                     >
//                       Course:{' '}
//                       <strong style={{ color: '#fff' }}>
//                         {requestModal.room.course ||
//                           'General Study'}
//                       </strong>
//                     </span>
//                   </div>
//                 </div>

//                 <label
//                   style={{
//                     display: 'block',
//                     marginBottom: 7,
//                     color: 'rgba(255,255,255,0.6)',
//                     fontSize: 10,
//                     fontWeight: 600,
//                   }}
//                 >
//                   Message to host
//                   <span
//                     style={{
//                       color: 'rgba(255,255,255,0.25)',
//                       fontWeight: 400,
//                     }}
//                   >
//                     {' '}
//                     (optional)
//                   </span>
//                 </label>

//                 <textarea
//                   value={requestMessage}
//                   onChange={(event) =>
//                     setRequestMessage(event.target.value)
//                   }
//                   placeholder="Tell the host why you would like to join..."
//                   rows={4}
//                   style={{
//                     width: '100%',
//                     boxSizing: 'border-box',
//                     resize: 'vertical',
//                     minHeight: 95,
//                     padding: 12,
//                     borderRadius: 11,
//                     outline: 'none',
//                     background: '#08080b',
//                     border: '1px solid rgba(255,255,255,0.09)',
//                     color: '#fff',
//                     fontSize: 11,
//                     lineHeight: 1.5,
//                   }}
//                 />

//                 <div
//                   style={{
//                     display: 'flex',
//                     gap: 9,
//                     marginTop: 17,
//                   }}
//                 >
//                   <button
//                     type="button"
//                     onClick={() =>
//                       setRequestModal({
//                         open: false,
//                         room: null,
//                       })
//                     }
//                     style={{
//                       flex: 1,
//                       height: 40,
//                       borderRadius: 10,
//                       background: 'rgba(255,255,255,0.05)',
//                       border:
//                         '1px solid rgba(255,255,255,0.08)',
//                       color: 'rgba(255,255,255,0.75)',
//                       cursor: 'pointer',
//                       fontSize: 11,
//                       fontWeight: 600,
//                     }}
//                   >
//                     Cancel
//                   </button>

//                   <button
//                     type="button"
//                     onClick={confirmAccessRequest}
//                     style={{
//                       flex: 1.5,
//                       height: 40,
//                       border: 'none',
//                       borderRadius: 10,
//                       background: '#1476d4',
//                       color: '#fff',
//                       cursor: 'pointer',
//                       fontSize: 11,
//                       fontWeight: 700,
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       gap: 7,
//                     }}
//                   >
//                     <UserPlus size={14} />
//                     Send Request
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     )
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | ACTIVE ROOM WORKSPACE
//   |--------------------------------------------------------------------------
//   |
//   | Once a room is selected, the interface changes to the existing
//   | collaborative workspace.
//   |
//   */
//   const roomParticipants = getRoomParticipants(activeRoom)

//   return (
//     <div
//       style={{
//         width: '100%',
//         minHeight: 'calc(100vh - 56px)',
//         padding: '28px',
//         boxSizing: 'border-box',
//         background: '#07070a',
//         color: '#fff',
//       }}
//     >
//       {/* ================================================================ */}
//       {/* Workspace Header                                                  */}
//       {/* ================================================================ */}

//       <div
//         style={{
//           marginBottom: 18,
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-between',
//           gap: 15,
//           flexWrap: 'wrap',
//         }}
//       >
//         <div>
//           <div
//             style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: 9,
//               marginBottom: 5,
//             }}
//           >
//             {activeRoom.access === 'Invite' && (
//               <Lock
//                 size={14}
//                 style={{
//                   color: '#60a5fa',
//                 }}
//               />
//             )}

//             <span
//               style={{
//                 color: 'rgba(255,255,255,0.38)',
//                 fontSize: 10,
//                 fontWeight: 700,
//                 textTransform: 'uppercase',
//                 letterSpacing: '0.1em',
//               }}
//             >
//               Team Room
//             </span>
//           </div>

//           <h1
//             style={{
//               margin: 0,
//               color: '#fff',
//               fontSize: 22,
//               fontWeight: 700,
//             }}
//           >
//             {activeRoom.title}
//           </h1>

//           <p
//             style={{
//               margin: '5px 0 0',
//               color: 'rgba(255,255,255,0.4)',
//               fontSize: 11,
//             }}
//           >
//             {activeRoom.course || 'General Study'}
//             {' · '}
//             Host: {activeRoom.host || 'Unknown'}
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={handleLeaveRoom}
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: 7,
//             height: 37,
//             padding: '0 13px',
//             borderRadius: 9,
//             background: 'rgba(248,113,113,0.06)',
//             border: '1px solid rgba(248,113,113,0.15)',
//             color: 'rgba(248,113,113,0.82)',
//             cursor: 'pointer',
//             fontSize: 10,
//             fontWeight: 700,
//           }}
//         >
//           <LogOut size={13} />
//           Leave Room
//         </button>
//       </div>

//       {/* ================================================================ */}
//       {/* Workspace Layout                                                  */}
//       {/* ================================================================ */}

//       <div
//         style={{
//           display: 'grid',
//           gridTemplateColumns: 'minmax(0, 1fr) 280px',
//           gap: 18,
//           alignItems: 'start',
//         }}
//       >
//         {/* ============================================================ */}
//         {/* Main Workspace                                                */}
//         {/* ============================================================ */}

//         <div
//           style={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: 16,
//             minWidth: 0,
//           }}
//         >
//           {/* ---------------------------------------------------------- */}
//           {/* Chat                                                         */}
//           {/* ---------------------------------------------------------- */}

//           <ChatPanel
//             roomName={activeRoom.title}
//             roomId={activeRoom.id}
//           />

//           {/* ---------------------------------------------------------- */}
//           {/* Whiteboard                                                   */}
//           {/* ---------------------------------------------------------- */}

//           {showWhiteboard ? (
//             <>
//               <Whiteboard />

//               <button
//                 type="button"
//                 onClick={() => setShowWhiteboard(false)}
//                 style={{
//                   width: '100%',
//                   height: 38,
//                   borderRadius: 9,
//                   border: '1px solid rgba(255,255,255,0.08)',
//                   background: 'rgba(255,255,255,0.04)',
//                   color: 'rgba(255,255,255,0.55)',
//                   cursor: 'pointer',
//                   fontSize: 10,
//                   fontWeight: 600,
//                 }}
//               >
//                 Collapse Whiteboard
//               </button>
//             </>
//           ) : (
//             <button
//               type="button"
//               onClick={() => setShowWhiteboard(true)}
//               style={{
//                 minHeight: 190,
//                 width: '100%',
//                 borderRadius: 14,
//                 border: '1px solid rgba(255,255,255,0.08)',
//                 background:
//                   'linear-gradient(145deg, #111116, #0c0c0f)',
//                 cursor: 'pointer',
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'center',
//                 padding: 25,
//               }}
//             >
//               <div
//                 style={{
//                   textAlign: 'center',
//                 }}
//               >
//                 <div
//                   style={{
//                     width: 48,
//                     height: 48,
//                     margin: '0 auto 12px',
//                     borderRadius: 13,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     background: 'rgba(124,58,237,0.09)',
//                     border:
//                       '1px solid rgba(124,58,237,0.18)',
//                     color: '#a78bfa',
//                   }}
//                 >
//                   <Pencil size={20} />
//                 </div>

//                 <p
//                   style={{
//                     margin: '0 0 5px',
//                     color: '#fff',
//                     fontSize: 13,
//                     fontWeight: 700,
//                   }}
//                 >
//                   Open Collaborative Whiteboard
//                 </p>

//                 <p
//                   style={{
//                     margin: 0,
//                     color: 'rgba(255,255,255,0.36)',
//                     fontSize: 10,
//                   }}
//                 >
//                   Sketch ideas, diagrams and project concepts together.
//                 </p>
//               </div>
//             </button>
//           )}
//         </div>

//         {/* ============================================================ */}
//         {/* Right Workspace Sidebar                                       */}
//         {/* ============================================================ */}

//         <div
//           style={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: 16,
//             minWidth: 0,
//           }}
//         >
//           {/* ---------------------------------------------------------- */}
//           {/* Live Studio                                                  */}
//           {/* ---------------------------------------------------------- */}

//           <div
//             style={{
//               background: '#111827',
//               border: '1px solid rgba(99,102,241,0.18)',
//               borderRadius: 14,
//               padding: 16,
//             }}
//           >
//             <div
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 gap: 8,
//                 paddingBottom: 12,
//                 borderBottom:
//                   '1px solid rgba(255,255,255,0.07)',
//               }}
//             >
//               <Video
//                 size={15}
//                 style={{
//                   color: '#93c5fd',
//                 }}
//               />

//               <h3
//                 style={{
//                   margin: 0,
//                   color: 'rgba(255,255,255,0.65)',
//                   fontSize: 11,
//                   fontWeight: 700,
//                   textTransform: 'uppercase',
//                   letterSpacing: '0.07em',
//                 }}
//               >
//                 Live Studio
//               </h3>
//             </div>

//             <div
//               style={{
//                 marginTop: 14,
//                 padding: 18,
//                 borderRadius: 12,
//                 background: 'rgba(0,0,0,0.20)',
//                 textAlign: 'center',
//               }}
//             >
//               <p
//                 style={{
//                   margin: '0 0 7px',
//                   color: 'rgba(255,255,255,0.68)',
//                   fontSize: 11,
//                   lineHeight: 1.6,
//                 }}
//               >
//                 Ready to collaborate?
//               </p>

//               <p
//                 style={{
//                   margin: 0,
//                   color: 'rgba(255,255,255,0.32)',
//                   fontSize: 9,
//                   lineHeight: 1.6,
//                 }}
//               >
//                 Start an audio or video session with members of this
//                 Team Room.
//               </p>
//             </div>

//             <div
//               style={{
//                 display: 'grid',
//                 gridTemplateColumns: '1fr 1fr',
//                 gap: 9,
//                 marginTop: 12,
//               }}
//             >
//               <button
//                 type="button"
//                 style={{
//                   minHeight: 64,
//                   borderRadius: 11,
//                   border:
//                     '1px solid rgba(20,184,166,0.20)',
//                   background:
//                     'rgba(20,184,166,0.08)',
//                   color: '#2dd4bf',
//                   cursor: 'pointer',
//                   fontSize: 10,
//                   fontWeight: 700,
//                 }}
//               >
//                 <MessageCircle
//                   size={15}
//                   style={{
//                     display: 'block',
//                     margin: '0 auto 6px',
//                   }}
//                 />
//                 Ring Audio
//               </button>

//               <button
//                 type="button"
//                 style={{
//                   minHeight: 64,
//                   borderRadius: 11,
//                   border:
//                     '1px solid rgba(59,130,246,0.20)',
//                   background:
//                     'rgba(59,130,246,0.08)',
//                   color: '#60a5fa',
//                   cursor: 'pointer',
//                   fontSize: 10,
//                   fontWeight: 700,
//                 }}
//               >
//                 <Video
//                   size={15}
//                   style={{
//                     display: 'block',
//                     margin: '0 auto 6px',
//                   }}
//                 />
//                 Ring Video
//               </button>
//             </div>
//           </div>

//           {/* ---------------------------------------------------------- */}
//           {/* Participants                                                 */}
//           {/* ---------------------------------------------------------- */}

//           <div
//             style={{
//               background: '#111',
//               border:
//                 '1px solid rgba(255,255,255,0.08)',
//               borderRadius: 14,
//               padding: 16,
//             }}
//           >
//             <div
//               style={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 gap: 10,
//                 marginBottom: 12,
//               }}
//             >
//               <div
//                 style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: 8,
//                 }}
//               >
//                 <Users
//                   size={14}
//                   style={{
//                     color: 'rgba(255,255,255,0.48)',
//                   }}
//                 />

//                 <h3
//                   style={{
//                     margin: 0,
//                     color: '#fff',
//                     fontSize: 11,
//                     fontWeight: 700,
//                   }}
//                 >
//                   Participants
//                 </h3>
//               </div>

//               <span
//                 style={{
//                   color: 'rgba(255,255,255,0.35)',
//                   fontSize: 9,
//                 }}
//               >
//                 {getActiveCount(activeRoom)}/
//                 {activeRoom.capacity || '—'}
//               </span>
//             </div>

//             {roomParticipants.length === 0 ? (
//               <div
//                 style={{
//                   padding: 20,
//                   borderRadius: 10,
//                   background: 'rgba(255,255,255,0.025)',
//                   border:
//                     '1px solid rgba(255,255,255,0.04)',
//                   textAlign: 'center',
//                 }}
//               >
//                 <Users
//                   size={22}
//                   style={{
//                     color: 'rgba(255,255,255,0.18)',
//                     margin: '0 auto 8px',
//                   }}
//                 />

//                 <p
//                   style={{
//                     margin: 0,
//                     color: 'rgba(255,255,255,0.35)',
//                     fontSize: 10,
//                   }}
//                 >
//                   No invited participants yet.
//                 </p>
//               </div>
//             ) : (
//               <div
//                 style={{
//                   display: 'flex',
//                   flexDirection: 'column',
//                   gap: 7,
//                 }}
//               >
//                 {roomParticipants.map((participant, index) => {
//                   const participantName =
//                     participant?.name ||
//                     participant?.fullName ||
//                     participant?.username ||
//                     'Participant'

//                   const initials = participantName
//                     .split(' ')
//                     .map((part) => part.charAt(0))
//                     .join('')
//                     .slice(0, 2)
//                     .toUpperCase()

//                   return (
//                     <div
//                       key={
//                         participant?.id ||
//                         participant?.email ||
//                         `${participantName}-${index}`
//                       }
//                       style={{
//                         display: 'flex',
//                         alignItems: 'center',
//                         gap: 9,
//                         padding: '9px 10px',
//                         borderRadius: 9,
//                         background:
//                           'rgba(255,255,255,0.025)',
//                         border:
//                           '1px solid rgba(255,255,255,0.04)',
//                       }}
//                     >
//                       <div
//                         style={{
//                           width: 30,
//                           height: 30,
//                           flexShrink: 0,
//                           borderRadius: '50%',
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'center',
//                           background:
//                             'rgba(124,58,237,0.12)',
//                           color: '#c4b5fd',
//                           fontSize: 9,
//                           fontWeight: 700,
//                         }}
//                       >
//                         {initials}
//                       </div>

//                       <div
//                         style={{
//                           minWidth: 0,
//                           flex: 1,
//                         }}
//                       >
//                         <p
//                           style={{
//                             margin: 0,
//                             color: '#fff',
//                             fontSize: 10,
//                             fontWeight: 600,
//                             overflow: 'hidden',
//                             textOverflow: 'ellipsis',
//                             whiteSpace: 'nowrap',
//                           }}
//                         >
//                           {participantName}
//                         </p>

//                         <p
//                           style={{
//                             margin: '3px 0 0',
//                             color: '#4ade80',
//                             fontSize: 8,
//                           }}
//                         >
//                           Member
//                         </p>
//                       </div>

//                       <CheckCircle2
//                         size={12}
//                         style={{
//                           color: '#4ade80',
//                         }}
//                       />
//                     </div>
//                   )
//                 })}
//               </div>
//             )}
//           </div>

//           {/* ---------------------------------------------------------- */}
//           {/* Room Information                                             */}
//           {/* ---------------------------------------------------------- */}

//           <div
//             style={{
//               background: 'rgba(0,34,68,0.32)',
//               border:
//                 '1px solid rgba(99,102,241,0.14)',
//               borderRadius: 14,
//               padding: 15,
//             }}
//           >
//             <p
//               style={{
//                 margin: '0 0 11px',
//                 color: 'rgba(255,255,255,0.36)',
//                 fontSize: 9,
//                 fontWeight: 700,
//                 textTransform: 'uppercase',
//                 letterSpacing: '0.08em',
//               }}
//             >
//               Room Information
//             </p>

//             <div
//               style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 gap: 9,
//               }}
//             >
//               <div
//                 style={{
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   gap: 10,
//                 }}
//               >
//                 <span
//                   style={{
//                     color: 'rgba(255,255,255,0.38)',
//                     fontSize: 10,
//                   }}
//                 >
//                   Course
//                 </span>

//                 <span
//                   style={{
//                     color: '#fff',
//                     fontSize: 10,
//                     fontWeight: 600,
//                     textAlign: 'right',
//                   }}
//                 >
//                   {activeRoom.course || 'General Study'}
//                 </span>
//               </div>

//               <div
//                 style={{
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   gap: 10,
//                 }}
//               >
//                 <span
//                   style={{
//                     color: 'rgba(255,255,255,0.38)',
//                     fontSize: 10,
//                   }}
//                 >
//                   Host
//                 </span>

//                 <span
//                   style={{
//                     color: '#fff',
//                     fontSize: 10,
//                     fontWeight: 600,
//                   }}
//                 >
//                   {activeRoom.host || 'Unknown'}
//                 </span>
//               </div>

//               <div
//                 style={{
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   gap: 10,
//                 }}
//               >
//                 <span
//                   style={{
//                     color: 'rgba(255,255,255,0.38)',
//                     fontSize: 10,
//                   }}
//                 >
//                   Capacity
//                 </span>

//                 <span
//                   style={{
//                     color: '#fff',
//                     fontSize: 10,
//                     fontWeight: 700,
//                   }}
//                 >
//                   {getActiveCount(activeRoom)}/
//                   {activeRoom.capacity || '—'}
//                 </span>
//               </div>

//               <div
//                 style={{
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   gap: 10,
//                 }}
//               >
//                 <span
//                   style={{
//                     color: 'rgba(255,255,255,0.38)',
//                     fontSize: 10,
//                   }}
//                 >
//                   Access
//                 </span>

//                 <span
//                   style={{
//                     color:
//                       activeRoom.access === 'Invite'
//                         ? '#93c5fd'
//                         : '#4ade80',
//                     fontSize: 10,
//                     fontWeight: 600,
//                   }}
//                 >
//                   {getAccessLabel(activeRoom.access)}
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* ================================================================ */}
//       {/* Typing Indicator                                                  */}
//       {/* ================================================================ */}

//       {someoneTyping && (
//         <div
//           style={{
//             position: 'fixed',
//             bottom: 24,
//             left: 300,
//             zIndex: 80,
//           }}
//         >
//           <TypingIndicator
//             author={
//               roomParticipants[0]?.name ||
//               activeRoom.host ||
//               'Participant'
//             }
//           />
//         </div>
//       )}
//     </div>
//   )
// }








'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { decodeJWT } from '@/lib/helpers'

import {
  Users,
  LogOut,
  ShieldAlert,
  Lock,
  Search,
  User,
  BookOpen,
  ArrowRight,
  Clock,
  MessageCircle,
  Video,
  Pencil,
  CheckCircle2,
  UserPlus,
  X,
  Play,
  RotateCcw,
  Music,
  Volume2,
  VolumeX,
} from 'lucide-react'

import ChatPanel from '@/components/teamrooms/ChatPanel'
import Whiteboard from '@/components/teamrooms/Whiteboard'
import LiveSession from '@/components/teamrooms/LiveSession'
import RoomCard from '@/components/teamrooms/RoomCard'
import MindBridgeSuggestion from '@/components/teamrooms/MindBridgeSuggestion'
import TypingIndicator from '@/components/teamrooms/TypingIndicator'

const WAITING_ROOM_SOUNDS = [
  'waitingLord forgive me.mp3',
  'waitingasiandynasty.mp3',
  'waitingdeadweight.mp3',
  'waitinghorsehead.mp3',
  'waitingicecold.mp3',
  'waitingroom.mp3',
  'waitingsunrisesuprise.mp3',
]

const BREAK_SOUNDS = [
  'breakbirds.mp3',
  'breakitaly.mp3',
  'breakpearls 3.mp3',
  'breakrain.mp3',
  'breakunder my skin.mp3',
]

/*
|--------------------------------------------------------------------------
| TeamRooms
|--------------------------------------------------------------------------
|
| IMPORTANT:
| - No MOCK_ROOMS
| - No MOCK_PARTICIPANTS
| - Rooms are loaded from:
|     localStorage.getItem('custom_study_sessions')
|
| NEW:
| - Join Room -> Waiting Room
| - Participants wait for host
| - Host can Start Session
| - Background waiting-room music
| - Participants are visible in waiting room
|
|--------------------------------------------------------------------------
*/

export default function TeamRooms() {
  const [rooms, setRooms] = useState([])
  const [activeRoom, setActiveRoom] = useState(null)

  /*
  |--------------------------------------------------------------------------
  | NEW: Waiting room state
  |--------------------------------------------------------------------------
  */
  const [waitingRoom, setWaitingRoom] = useState(null)
  const [waitingMusicEnabled, setWaitingMusicEnabled] = useState(true)
  const [waitingMusicPlaying, setWaitingMusicPlaying] = useState(false)
  const [waitingMusicVolume, setWaitingMusicVolume] = useState(0.35)
  const [startCountdown, setStartCountdown] = useState(null)
  const [waitingMusicSource, setWaitingMusicSource] = useState(null)

  /*
  |--------------------------------------------------------------------------
  | NEW: Web Audio references
  |--------------------------------------------------------------------------
  */
  const waitingMusicRef = useRef(null)

  const [showWhiteboard, setShowWhiteboard] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [timerMode, setTimerMode] = useState('Focus')
  const [timerRunning, setTimerRunning] = useState(false)
  const [timerCycle, setTimerCycle] = useState(0)
  const [timerSeconds, setTimerSeconds] = useState(25 * 60)
  const [breakSound, setBreakSound] = useState(null)
  const [phaseCountdown, setPhaseCountdown] = useState(null)
  const [showAddMemberForm, setShowAddMemberForm] = useState(false)
  const [newMemberName, setNewMemberName] = useState('')
  const [newMemberEmail, setNewMemberEmail] = useState('')
  const breakAudioRef = useRef(null)
  const phaseAudioRef = useRef(null)
  const { user: authUser } = useAuth()

  const currentUser = useMemo(() => {
    if (typeof window === 'undefined') return null

    const token =
      localStorage.getItem('mb_token') || localStorage.getItem('authToken')
    let decodedUser = null
    if (token) {
      decodedUser = decodeJWT(token)
      if (decodedUser) {
        localStorage.setItem('mb_token', token)
      }
    }

    let storedUser = null
    const directUser = localStorage.getItem('current_user')
    if (directUser) {
      try {
        const parsed = JSON.parse(directUser)
        const storedIdentity = parsed?.id || parsed?.userId || parsed?._id || parsed?.sub || parsed?.user_id || parsed?.identity || parsed?.email || parsed?.name || parsed?.full_name
        if (storedIdentity) storedUser = parsed
      } catch {
        // Ignore invalid localStorage values
      }
    }

    const mergedUser = {
      ...(decodedUser || {}),
      ...(storedUser || {}),
      ...(authUser || {}),
    }

    const resolvedUser = {
      ...mergedUser,
      id: authUser?.id || storedUser?.id || storedUser?.userId || storedUser?._id || decodedUser?.sub || decodedUser?.user_id || decodedUser?.id || decodedUser?.identity,
      email: authUser?.email || storedUser?.email || decodedUser?.email || '',
      full_name: authUser?.full_name || authUser?.fullName || storedUser?.full_name || storedUser?.fullName || storedUser?.name || decodedUser?.full_name || decodedUser?.name || '',
      name: authUser?.name || storedUser?.name || decodedUser?.name || '',
    }

    if (resolvedUser.id || resolvedUser.email || resolvedUser.full_name || resolvedUser.name) {
      return resolvedUser
    }

    const possibleKeys = [
      'current_user',
      'currentUser',
      'user',
      'profile',
      'logged_in_user',
      'auth_user',
    ]

    for (const key of possibleKeys) {
      try {
        const stored = localStorage.getItem(key)
        if (!stored) continue

        const parsed = JSON.parse(stored)
        if (parsed) return parsed
      } catch {
        // Ignore invalid localStorage values
      }
    }

    return null
  }, [authUser])

  const [requestModal, setRequestModal] = useState({
    open: false,
    room: null,
  })

  const [requestMessage, setRequestMessage] = useState('')

  /*
  |--------------------------------------------------------------------------
  | Load Team Rooms
  |--------------------------------------------------------------------------
  */

  const loadRooms = useCallback(() => {
    if (typeof window === 'undefined') return

    try {
      const storedRooms = JSON.parse(
        localStorage.getItem('custom_study_sessions') || '[]'
      )

      if (Array.isArray(storedRooms)) {
        setRooms(storedRooms)

        /*
        |--------------------------------------------------------------------------
        | NEW:
        | If we are currently waiting in a room, keep that room synchronized.
        |--------------------------------------------------------------------------
        */
        if (waitingRoom?.id) {
          const updatedWaitingRoom = storedRooms.find(
            (room) => String(room.id) === String(waitingRoom.id)
          )

          if (updatedWaitingRoom) {
            setWaitingRoom(updatedWaitingRoom)

            /*
            |--------------------------------------------------------------------------
            | If host has started the session, move everyone into workspace.
            |--------------------------------------------------------------------------
            */
            if (updatedWaitingRoom.sessionStarted === true) {
              if (waitingMusicRef.current) {
                waitingMusicRef.current.pause()
                waitingMusicRef.current.currentTime = 0
              }
              setWaitingMusicPlaying(false)
              setWaitingMusicSource(null)
              setActiveRoom(updatedWaitingRoom)
              setWaitingRoom(null)
              setStartCountdown(null)
            } else if (updatedWaitingRoom.countdownStartedAt) {
              setStartCountdown(
                Math.max(
                  0,
                  5 - Math.ceil(
                    (Date.now() - new Date(updatedWaitingRoom.countdownStartedAt).getTime()) / 1000
                  )
                )
              )
            }
          }
        }

        /*
        |--------------------------------------------------------------------------
        | If active room is already open, keep it synchronized too.
        |--------------------------------------------------------------------------
        */
        if (activeRoom?.id) {
          const updatedActiveRoom = storedRooms.find(
            (room) => String(room.id) === String(activeRoom.id)
          )

          if (updatedActiveRoom) {
            setActiveRoom(updatedActiveRoom)
          }
        }
      } else {
        setRooms([])
      }
    } catch (error) {
      console.error('Failed to load Team Rooms:', error)
      setRooms([])
    }
  }, [activeRoom?.id, waitingRoom?.id])

  useEffect(() => {
    const initTimer = setTimeout(() => {
      loadRooms()
    }, 0)

    const handleStorageChange = (event) => {
      if (event.key === 'custom_study_sessions') {
        loadRooms()
      }
    }

    const handleRoomsUpdated = () => {
      loadRooms()
    }

    window.addEventListener('storage', handleStorageChange)
    window.addEventListener('teamRoomsUpdated', handleRoomsUpdated)

    return () => {
      clearTimeout(initTimer)
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('teamRoomsUpdated', handleRoomsUpdated)
    }
  }, [loadRooms])

  /*
  |--------------------------------------------------------------------------
  | Refresh rooms periodically
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const interval = setInterval(() => {
      loadRooms()
    }, 1500)

    return () => clearInterval(interval)
  }, [waitingRoom?.id, activeRoom?.id])

  useEffect(() => {
    if (!waitingRoom?.countdownStartedAt || waitingRoom.sessionStarted) {
      setStartCountdown(null)
      return
    }

    const updateCountdown = () => {
      const elapsed = Math.floor(
        (Date.now() - new Date(waitingRoom.countdownStartedAt).getTime()) / 1000
      )
      const remaining = Math.max(0, 5 - elapsed)
      setStartCountdown(remaining)

      if (remaining === 0) {
        try {
          const existingRooms = JSON.parse(
            localStorage.getItem('custom_study_sessions') || '[]'
          )
          const updatedRooms = existingRooms.map((room) => {
            if (String(room.id) !== String(waitingRoom.id)) return room

            return {
              ...room,
              sessionStarted: true,
              countdownStartedAt: null,
              startedAt: new Date().toISOString(),
              participants: Array.isArray(room.participants)
                ? room.participants.map((participant) => ({
                    ...participant,
                    status: 'active',
                  }))
                : [],
            }
          })

          localStorage.setItem(
            'custom_study_sessions',
            JSON.stringify(updatedRooms)
          )
          window.dispatchEvent(new Event('teamRoomsUpdated'))
        } catch (error) {
          console.error('Failed to start Team Room after countdown:', error)
        }
      }
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 250)
    return () => clearInterval(interval)
  }, [waitingRoom?.countdownStartedAt, waitingRoom?.sessionStarted, loadRooms])

  /*
  |--------------------------------------------------------------------------
  | Current user helpers
  |--------------------------------------------------------------------------
  */

  const getCurrentUserName = () => {
    if (!currentUser) return ''

    return (
      currentUser.full_name ||
      currentUser.fullName ||
      currentUser.name ||
      currentUser.username ||
      currentUser.displayName ||
      ''
    )
  }

  const getCurrentUserId = () => {
    if (!currentUser) return null

    return (
      currentUser.id ||
      currentUser.userId ||
      currentUser._id ||
      currentUser.sub ||
      currentUser.user_id ||
      currentUser.identity ||
      null
    )
  }

  const getCurrentUserEmail = () => {
    if (!currentUser) return ''

    return currentUser.email || ''
  }

  /*
  |--------------------------------------------------------------------------
  | Participant helpers
  |--------------------------------------------------------------------------
  */

  const getRoomParticipants = (room) => {
    if (!room) return []

    if (Array.isArray(room.participants)) {
      return room.participants
    }

    return []
  }

  const participantMatchesCurrentUser = (participant) => {
    if (!participant || !currentUser) return false

    const currentId = getCurrentUserId()
    const currentEmail = getCurrentUserEmail()
    const currentName = getCurrentUserName()

    if (
      currentId &&
      participant.id &&
      String(participant.id) === String(currentId)
    ) {
      return true
    }

    if (
      currentEmail &&
      participant.email &&
      participant.email.toLowerCase() === currentEmail.toLowerCase()
    ) {
      return true
    }

    if (
      currentName &&
      participant.name &&
      participant.name.toLowerCase() === currentName.toLowerCase()
    ) {
      return true
    }

    return false
  }

  /*
  |--------------------------------------------------------------------------
  | Check whether current user is host
  |--------------------------------------------------------------------------
  */

  const isHost = (room) => {
    if (!room) return false

    const currentName = getCurrentUserName()
    const currentEmail = getCurrentUserEmail()
    const currentId = getCurrentUserId()

    const normalizedName = currentName.trim().toLowerCase()
    const normalizedEmail = currentEmail.trim().toLowerCase()
    const identityMatches = (identity) => {
      if (!identity) return false

      return (
        (currentId && identity.id && String(identity.id) === String(currentId)) ||
        (normalizedEmail && identity.email && identity.email.trim().toLowerCase() === normalizedEmail) ||
        (normalizedName && identity.name && identity.name.trim().toLowerCase() === normalizedName)
      )
    }

    try {
      const hostedRoomIds = JSON.parse(
        localStorage.getItem('mindbridge_hosted_room_ids') || '[]'
      )

      if (
        Array.isArray(hostedRoomIds) &&
        hostedRoomIds.some((roomId) => String(roomId) === String(room.id))
      ) {
        return true
      }
    } catch {
      // Ignore invalid host-room storage and use room identity fields below.
    }

    if (
      currentId &&
      room.hostParticipantId &&
      String(room.hostParticipantId) === String(currentId)
    ) {
      return true
    }

    const currentUserIsMarkedHost = getRoomParticipants(room).some(
      (participant) => {
        if (!participant?.isHost) return false

        return identityMatches(participant)
      }
    )

    if (currentUserIsMarkedHost) return true

    if (
      currentId &&
      room.hostId &&
      String(room.hostId) === String(currentId)
    ) {
      return true
    }

    if (
      currentName &&
      room.host &&
      String(room.host).trim().toLowerCase() === normalizedName
    ) {
      return true
    }

    if (
      currentEmail &&
      room.hostEmail &&
      String(room.hostEmail).trim().toLowerCase() === normalizedEmail
    ) {
      return true
    }

    return false
  }

  /*
  |--------------------------------------------------------------------------
  | Get active count
  |--------------------------------------------------------------------------
  */

  const getActiveCount = (room) => {
    if (!room) return 0

    const capacity = Number(room.capacity) || 0

    let count = 0

    if (
      typeof room.activeUsers === 'number' &&
      Number.isFinite(room.activeUsers)
    ) {
      count = room.activeUsers
    } else if (Array.isArray(room.participants)) {
      count = room.participants.length
    }

    if (capacity > 0) {
      count = Math.min(count, capacity)
    }

    return Math.max(0, count)
  }

  /*
  |--------------------------------------------------------------------------
  | Access label
  |--------------------------------------------------------------------------
  */

  const getAccessLabel = (access) => {
    if (access === 'Invite') return 'Invite Only'
    if (access === 'Link') return 'Link Only'
    if (access === 'Listed') return 'Listed'

    return access || 'Listed'
  }

  /*
  |--------------------------------------------------------------------------
  | Access description
  |--------------------------------------------------------------------------
  */

  const getAccessDescription = (access) => {
    if (access === 'Invite') {
      return 'Host approval required'
    }

    if (access === 'Link') {
      return 'Anyone with the link'
    }

    if (access === 'Listed') {
      return 'Open to students'
    }

    return 'Access controlled'
  }

  /*
  |--------------------------------------------------------------------------
  | Room icon
  |--------------------------------------------------------------------------
  */

  const getRoomIcon = (room) => {
    const title = String(room?.title || '').toLowerCase()
    const course = String(room?.course || '').toLowerCase()

    if (
      title.includes('code') ||
      title.includes('program') ||
      course.includes('computer') ||
      course.includes('program')
    ) {
      return '💻'
    }

    if (
      title.includes('database') ||
      course.includes('database')
    ) {
      return '🗄️'
    }

    if (
      title.includes('python') ||
      course.includes('python')
    ) {
      return '🐍'
    }

    if (
      title.includes('design') ||
      course.includes('design')
    ) {
      return '📐'
    }

    return '👥'
  }

  /*
  |--------------------------------------------------------------------------
  | Filter rooms
  |--------------------------------------------------------------------------
  */

  const filteredRooms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) return rooms

    return rooms.filter((room) => {
      const title = String(room?.title || '').toLowerCase()
      const course = String(room?.course || '').toLowerCase()
      const host = String(room?.host || '').toLowerCase()
      const access = String(room?.access || '').toLowerCase()

      return (
        title.includes(query) ||
        course.includes(query) ||
        host.includes(query) ||
        access.includes(query)
      )
    })
  }, [rooms, searchQuery])

  /*
  |--------------------------------------------------------------------------
  | NEW: Add current user to waiting room
  |--------------------------------------------------------------------------
  */

  const addCurrentUserToWaitingRoom = (room) => {
    if (!room) return null

    const userName = getCurrentUserName()
    const userId = getCurrentUserId()
    const userEmail = getCurrentUserEmail()

    if (!userId && !userName && !userEmail) {
      alert(
        'We could not identify your account. Please make sure you are logged in.'
      )

      return null
    }

    try {
      const existingRooms = JSON.parse(
        localStorage.getItem('custom_study_sessions') || '[]'
      )

      let updatedRoom = null

      const updatedRooms = existingRooms.map((storedRoom) => {
        if (String(storedRoom.id) !== String(room.id)) {
          return storedRoom
        }

        let participants = Array.isArray(storedRoom.participants)
          ? [...storedRoom.participants]
          : []

        /*
        |--------------------------------------------------------------------------
        | Don't add the same participant twice
        |--------------------------------------------------------------------------
        */

        const alreadyParticipant = participants.some(
          participantMatchesCurrentUser
        )

        if (!alreadyParticipant) {
          participants.push({
            id: userId || `participant-${Date.now()}`,
            name: userName || 'Student',
            email: userEmail || '',
            joinedAt: new Date().toISOString(),
            status: 'waiting',
          })
        }

        const waitingRoomSound =
          storedRoom.waitingRoomSound ||
          WAITING_ROOM_SOUNDS[Math.floor(Math.random() * WAITING_ROOM_SOUNDS.length)]

        updatedRoom = {
          ...storedRoom,
          participants,
          activeUsers: participants.length,
          sessionStarted: storedRoom.sessionStarted === true,
          waitingRoomSound,
        }

        return updatedRoom
      })

      localStorage.setItem(
        'custom_study_sessions',
        JSON.stringify(updatedRooms)
      )

      window.dispatchEvent(new Event('teamRoomsUpdated'))

      setRooms(updatedRooms)

      return updatedRoom
    } catch (error) {
      console.error(
        'Failed to add participant to waiting room:',
        error
      )

      alert('Unable to join the waiting room. Please try again.')

      return null
    }
  }

  /*
  |--------------------------------------------------------------------------
  | NEW: Background waiting-room music
  |--------------------------------------------------------------------------
  |
  | This creates a very soft ambient tone using Web Audio.
  | No external MP3 file is required.
  |
  */

  const startWaitingMusic = () => {
    const audio = waitingMusicRef.current
    if (!audio || !waitingMusicEnabled) return

    audio.volume = waitingMusicVolume
    audio.play()
      .then(() => setWaitingMusicPlaying(true))
      .catch((error) => {
        console.error('Unable to start waiting room music:', error)
      })
  }

  const stopWaitingMusic = () => {
    const audio = waitingMusicRef.current
    if (audio) audio.pause()
    setWaitingMusicPlaying(false)
  }

  /*
  |--------------------------------------------------------------------------
  | Toggle music
  |--------------------------------------------------------------------------
  */

  const toggleWaitingMusic = () => {
    if (waitingMusicPlaying) {
      stopWaitingMusic()
      setWaitingMusicEnabled(false)
      return
    }

    setWaitingMusicEnabled(true)
    startWaitingMusic()
  }

  const changeWaitingMusicVolume = (event) => {
    const volume = Number(event.target.value)
    setWaitingMusicVolume(volume)

    if (waitingMusicRef.current) {
      waitingMusicRef.current.volume = volume
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Clean up music
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    return () => {
      if (waitingMusicRef.current) {
        waitingMusicRef.current.pause()
      }
    }
  }, [])

  /*
  |--------------------------------------------------------------------------
  | NEW: Enter waiting room
  |--------------------------------------------------------------------------
  */

  const enterWaitingRoom = (room) => {
    if (!room) return

    const capacity = Number(room.capacity) || 0
    const activeCount = getActiveCount(room)

    /*
    |--------------------------------------------------------------------------
    | Capacity check
    |--------------------------------------------------------------------------
    */

    if (
      capacity > 0 &&
      activeCount >= capacity &&
      !isHost(room)
    ) {
      alert('This Team Room is currently full.')
      return
    }

    /*
    |--------------------------------------------------------------------------
    | If session is already started, go directly into workspace.
    |--------------------------------------------------------------------------
    */

    if (room.sessionStarted === true) {
      setActiveRoom(room)
      setWaitingRoom(null)
      setShowWhiteboard(false)
      return
    }

    /*
    |--------------------------------------------------------------------------
    | Add user to participants
    |--------------------------------------------------------------------------
    */

    const updatedRoom = addCurrentUserToWaitingRoom(room)

    if (!updatedRoom) return

    /*
    |--------------------------------------------------------------------------
    | Open waiting room
    |--------------------------------------------------------------------------
    */

    setActiveRoom(null)
    setWaitingRoom(updatedRoom)
    setWaitingMusicSource(updatedRoom.waitingRoomSound)
    setShowWhiteboard(false)

    /*
    |--------------------------------------------------------------------------
    | Start music after the click.
    |--------------------------------------------------------------------------
    */

    setTimeout(() => startWaitingMusic(), 100)
  }

  /*
  |--------------------------------------------------------------------------
  | Enter room
  |--------------------------------------------------------------------------
  */

  const enterRoom = (room) => {
    if (!room) return

    /*
    |--------------------------------------------------------------------------
    | CHANGED:
    | Instead of opening workspace immediately, go to waiting room.
    |--------------------------------------------------------------------------
    */

    enterWaitingRoom(room)
  }

  /*
  |--------------------------------------------------------------------------
  | Request access to Invite Only room
  |--------------------------------------------------------------------------
  */

  const requestRoomAccess = (room) => {
    if (!room) return

    /*
    |--------------------------------------------------------------------------
    | Host can enter immediately.
    |--------------------------------------------------------------------------
    */

    if (isHost(room)) {
      enterWaitingRoom(room)
      return
    }

    /*
    |--------------------------------------------------------------------------
    | A user already explicitly invited to the room can enter.
    |--------------------------------------------------------------------------
    */

    const participants = getRoomParticipants(room)

    const alreadyInvited = participants.some(
      (participant) => participantMatchesCurrentUser(participant)
    )

    if (alreadyInvited) {
      enterWaitingRoom(room)
      return
    }

    /*
    |--------------------------------------------------------------------------
    | Capacity check.
    |--------------------------------------------------------------------------
    */

    const activeCount = getActiveCount(room)
    const capacity = Number(room.capacity) || 0

    if (
      capacity > 0 &&
      activeCount >= capacity
    ) {
      alert('This Team Room is currently full.')
      return
    }

    /*
    |--------------------------------------------------------------------------
    | Check pending request.
    |--------------------------------------------------------------------------
    */

    const pendingRequests = Array.isArray(room.pendingRequests)
      ? room.pendingRequests
      : []

    const alreadyPending = pendingRequests.some((request) => {
      if (!currentUser) return false

      if (
        request.id &&
        getCurrentUserId() &&
        String(request.id) === String(getCurrentUserId())
      ) {
        return true
      }

      if (
        request.email &&
        getCurrentUserEmail() &&
        request.email.toLowerCase() ===
          getCurrentUserEmail().toLowerCase()
      ) {
        return true
      }

      return (
        request.name &&
        getCurrentUserName() &&
        request.name.toLowerCase() ===
          getCurrentUserName().toLowerCase()
      )
    })

    if (alreadyPending) {
      alert(
        'Your access request is already waiting for the host.'
      )

      return
    }

    setRequestMessage('')

    setRequestModal({
      open: true,
      room,
    })
  }

  /*
  |--------------------------------------------------------------------------
  | Confirm access request
  |--------------------------------------------------------------------------
  */

  const confirmAccessRequest = () => {
    const room = requestModal.room

    if (!room) return

    const userName = getCurrentUserName()
    const userId = getCurrentUserId()
    const userEmail = getCurrentUserEmail()

    if (!userName && !userEmail) {
      alert(
        'We could not identify your account. Please make sure you are logged in before requesting access.'
      )

      return
    }

    try {
      const existingRooms = JSON.parse(
        localStorage.getItem('custom_study_sessions') || '[]'
      )

      const updatedRooms = existingRooms.map((storedRoom) => {
        if (
          String(storedRoom.id) !==
          String(room.id)
        ) {
          return storedRoom
        }

        const pendingRequests = Array.isArray(
          storedRoom.pendingRequests
        )
          ? [...storedRoom.pendingRequests]
          : []

        pendingRequests.push({
          id:
            userId ||
            `request-${Date.now()}`,
          name:
            userName ||
            'Student',
          email:
            userEmail ||
            '',
          message:
            requestMessage.trim(),
          requestedAt:
            new Date().toISOString(),
          status:
            'pending',
        })

        return {
          ...storedRoom,
          pendingRequests,
        }
      })

      localStorage.setItem(
        'custom_study_sessions',
        JSON.stringify(updatedRooms)
      )

      setRooms(updatedRooms)

      setRequestModal({
        open: false,
        room: null,
      })

      setRequestMessage('')

      alert(
        'Access request sent. The host must approve your request before you can enter this Team Room.'
      )
    } catch (error) {
      console.error(
        'Failed to request Team Room access:',
        error
      )

      alert(
        'Unable to send the access request. Please try again.'
      )
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Handle room selection
  |--------------------------------------------------------------------------
  */

  const handleRoomSelect = (room) => {
    if (!room) return

    if (room.access === 'Invite') {
      requestRoomAccess(room)
      return
    }

    /*
    |--------------------------------------------------------------------------
    | NEW:
    | Join -> Waiting Room
    |--------------------------------------------------------------------------
    */

    enterWaitingRoom(room)
  }

  /*
  |--------------------------------------------------------------------------
  | NEW: Host starts the session
  |--------------------------------------------------------------------------
  */

  const startSession = () => {
    if (!waitingRoom) return

    if (!isHost(waitingRoom)) {
      alert('Only the host can start this Team Room.')
      return
    }

    try {
      const existingRooms = JSON.parse(
        localStorage.getItem('custom_study_sessions') || '[]'
      )

      const updatedRooms = existingRooms.map((storedRoom) => {
        if (
          String(storedRoom.id) !==
          String(waitingRoom.id)
        ) {
          return storedRoom
        }

        return {
          ...storedRoom,

          /*
          |--------------------------------------------------------------------------
          | This flag tells everyone waiting that the host started.
          |--------------------------------------------------------------------------
          */

          sessionStarted: false,
          countdownStartedAt: storedRoom.countdownStartedAt || new Date().toISOString(),

          /*
          |--------------------------------------------------------------------------
          | Participants are no longer waiting.
          |--------------------------------------------------------------------------
          */

          participants: Array.isArray(
            storedRoom.participants
          )
            ? storedRoom.participants.map(
                (participant) => ({
                  ...participant,
                  status: 'active',
                })
              )
            : [],
        }
      })

      localStorage.setItem(
        'custom_study_sessions',
        JSON.stringify(updatedRooms)
      )

      window.dispatchEvent(
        new Event('teamRoomsUpdated')
      )

      const updatedRoom = updatedRooms.find(
        (room) =>
          String(room.id) ===
          String(waitingRoom.id)
      )

      if (updatedRoom) {
        setWaitingRoom(updatedRoom)
        setStartCountdown(5)
      }
    } catch (error) {
      console.error(
        'Failed to start Team Room session:',
        error
      )

      alert(
        'Unable to start the session. Please try again.'
      )
    }
  }

  /*
  |--------------------------------------------------------------------------
  | NEW: Leave waiting room
  |--------------------------------------------------------------------------
  */

  const leaveWaitingRoom = () => {
    if (!waitingRoom) return

    try {
      const existingRooms = JSON.parse(
        localStorage.getItem('custom_study_sessions') || '[]'
      )

      const updatedRooms = existingRooms.map((storedRoom) => {
        if (
          String(storedRoom.id) !==
          String(waitingRoom.id)
        ) {
          return storedRoom
        }

        const participants = Array.isArray(
          storedRoom.participants
        )
          ? storedRoom.participants.filter(
              (participant) =>
                !participantMatchesCurrentUser(
                  participant
                )
            )
          : []

        return {
          ...storedRoom,
          participants,
          activeUsers: participants.length,
        }
      })

      localStorage.setItem(
        'custom_study_sessions',
        JSON.stringify(updatedRooms)
      )

      window.dispatchEvent(
        new Event('teamRoomsUpdated')
      )

      setRooms(updatedRooms)
    } catch (error) {
      console.error(
        'Failed to leave waiting room:',
        error
      )
    }

    stopWaitingMusic()

    setWaitingRoom(null)
    setWaitingMusicSource(null)
  }

  /*
  |--------------------------------------------------------------------------
  | NEW: Waiting room participant list
  |--------------------------------------------------------------------------
  */

  const waitingParticipants = waitingRoom
    ? getRoomParticipants(waitingRoom)
    : []

  const timerDurations = useMemo(() => ({
    Focus: (Number(activeRoom?.focusMinutes) || 25) * 60,
    'Short Break': 5 * 60,
    'Long Break': 15 * 60,
  }), [activeRoom?.focusMinutes])

  const chooseBreakSound = (previousSound = null) => {
    const availableSounds = BREAK_SOUNDS.filter((sound) => sound !== previousSound)
    return availableSounds[Math.floor(Math.random() * availableSounds.length)]
  }

  useEffect(() => {
    if (!timerRunning) return

    const interval = setInterval(() => {
      setTimerSeconds((seconds) => {
        if (seconds > 1) return seconds - 1

        const totalCycles = Number(activeRoom?.cycles) || 4

        if (timerMode === 'Focus') {
          const completedCycle = timerCycle + 1
          const nextMode = completedCycle >= totalCycles ? 'Long Break' : 'Short Break'
          setTimerCycle(completedCycle)
          setTimerMode(nextMode)
          setBreakSound((previousSound) => chooseBreakSound(previousSound))
          setTimerRunning(false)
          setPhaseCountdown(5)
          return timerDurations[nextMode]
        }

        setTimerMode('Focus')
        setBreakSound(null)
        setTimerRunning(false)
        setPhaseCountdown(5)
        return timerDurations.Focus
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [activeRoom?.cycles, timerCycle, timerDurations, timerMode, timerRunning])

  useEffect(() => {
    const focusDuration = (Number(activeRoom?.focusMinutes) || 25) * 60
    setTimerMode('Focus')
    setTimerRunning(false)
    setTimerCycle(0)
    setTimerSeconds(focusDuration)
    setBreakSound(null)
    setPhaseCountdown(null)
  }, [activeRoom?.id, activeRoom?.focusMinutes])

  useEffect(() => {
    if (phaseCountdown === null) return

    if (phaseCountdown === 0) {
      setPhaseCountdown(null)
      setTimerRunning(true)
      return
    }

    const countdownTimer = setTimeout(() => {
      setPhaseCountdown((countdown) => countdown - 1)
    }, 1000)

    return () => clearTimeout(countdownTimer)
  }, [phaseCountdown])

  useEffect(() => {
    const audio = phaseAudioRef.current
    if (!audio) return

    if (phaseCountdown === null) {
      audio.pause()
      audio.currentTime = 0
      return
    }

    if (phaseCountdown === 5) {
      audio.currentTime = 0
      audio.volume = 0.35
      audio.play().catch((error) => {
        console.error('Unable to start Pomodoro countdown sound:', error)
      })
    }
  }, [phaseCountdown])

  useEffect(() => {
    const audio = breakAudioRef.current
    if (!audio) return

    if (!breakSound || timerMode === 'Focus' || phaseCountdown !== null) {
      audio.pause()
      audio.currentTime = 0
      return
    }

    audio.src = `/sounds/${breakSound}`
    audio.currentTime = 0
    audio.volume = 0.35
    audio.play().catch((error) => {
      console.error('Unable to start break sound:', error)
    })
  }, [breakSound, phaseCountdown, timerMode])

  const selectTimerMode = (mode) => {
    setTimerMode(mode)
    setTimerRunning(false)
    setTimerSeconds(timerDurations[mode])
    setPhaseCountdown(5)
    if (mode === 'Focus') {
      setBreakSound(null)
    } else {
      setBreakSound((previousSound) => chooseBreakSound(previousSound))
    }
  }

  const resetTimer = () => {
    setTimerRunning(false)
    setPhaseCountdown(null)
    setTimerSeconds(timerDurations[timerMode])
    if (timerMode !== 'Focus') {
      setBreakSound((previousSound) => chooseBreakSound(previousSound))
    }
  }

  const startTimer = () => {
    if (timerRunning || phaseCountdown !== null) return
    setPhaseCountdown(5)
  }

  /*
  |--------------------------------------------------------------------------
  | EMPTY STATE
  |--------------------------------------------------------------------------
  */

  const renderEmptyRooms = () => {
    return (
      <div
        style={{
          minHeight:
            'calc(100vh - 150px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border:
            '1px solid rgba(255,255,255,0.07)',
          borderRadius: 20,
          background:
            'linear-gradient(145deg, rgba(17,17,22,0.95), rgba(7,7,10,0.98))',
          padding: 40,
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 460,
            textAlign: 'center',
          }}
        >
          <div
            style={{
              width: 72,
              height: 72,
              margin: '0 auto 22px',
              borderRadius: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                'rgba(124,58,237,0.08)',
              border:
                '1px solid rgba(124,58,237,0.22)',
              color: '#a78bfa',
            }}
          >
            <Users size={30} />
          </div>

          <h2
            style={{
              margin: '0 0 10px',
              color: '#fff',
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            No Team Rooms Yet
          </h2>

          <p
            style={{
              margin: '0 auto',
              maxWidth: 380,
              color:
                'rgba(255,255,255,0.42)',
              fontSize: 13,
              lineHeight: 1.7,
            }}
          >
            Team Rooms created through
            Start New Session will appear
            here. Create a room and invite
            your classmates to collaborate.
          </p>
        </div>
      </div>
    )
  }

  /*
  |--------------------------------------------------------------------------
  | ROOM GRID
  |--------------------------------------------------------------------------
  */

  const renderRoomGrid = () => {
    if (filteredRooms.length === 0) {
      if (rooms.length === 0) {
        return renderEmptyRooms()
      }

      return (
        <div
          style={{
            minHeight: 420,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border:
              '1px solid rgba(255,255,255,0.07)',
            borderRadius: 20,
            background: '#0d0d10',
          }}
        >
          <div
            style={{
              textAlign: 'center',
            }}
          >
            <Search
              size={28}
              style={{
                color:
                  'rgba(255,255,255,0.3)',
                margin:
                  '0 auto 14px',
              }}
            />

            <h3
              style={{
                margin:
                  '0 0 6px',
                color: '#fff',
                fontSize: 16,
              }}
            >
              No rooms found
            </h3>

            <p
              style={{
                margin: 0,
                color:
                  'rgba(255,255,255,0.38)',
                fontSize: 12,
              }}
            >
              Try another room name,
              course, or host.
            </p>
          </div>
        </div>
      )
    }

    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns:
            'repeat(auto-fit, minmax(330px, 1fr))',
          gap: 18,
          alignItems: 'stretch',
        }}
      >
        {filteredRooms.map((room) => {
          const activeCount =
            getActiveCount(room)

          const capacity =
            Number(room.capacity) || 0

          const isFull =
            capacity > 0 &&
            activeCount >= capacity

          const inviteOnly =
            room.access === 'Invite'

          const hostRoom =
            isHost(room)

          return (
            <div
              key={room.id}
              style={{
                minHeight: 250,
                display: 'flex',
                flexDirection: 'column',
                justifyContent:
                  'space-between',
                background: '#111114',
                border:
                  '1px solid rgba(255,255,255,0.16)',
                borderRadius: 18,
                padding: 22,
                boxShadow:
                  '0 12px 30px rgba(0,0,0,0.12)',
                transition:
                  'transform 160ms ease, border-color 160ms ease, background 160ms ease',
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.transform =
                  'translateY(-2px)'

                event.currentTarget.style.borderColor =
                  inviteOnly
                    ? 'rgba(59,130,246,0.55)'
                    : 'rgba(255,255,255,0.18)'
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transform =
                  'translateY(0)'

                event.currentTarget.style.borderColor =
                  inviteOnly
                    ? 'rgba(59,130,246,0.35)'
                    : 'rgba(255,255,255,0.09)'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems:
                      'flex-start',
                    justifyContent:
                      'space-between',
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems:
                        'center',
                      gap: 12,
                      minWidth: 0,
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        flexShrink: 0,
                        borderRadius: 12,
                        display: 'flex',
                        alignItems:
                          'center',
                        justifyContent:
                          'center',
                        background:
                          inviteOnly
                            ? 'rgba(59,130,246,0.10)'
                            : 'rgba(124,58,237,0.10)',
                        border:
                          inviteOnly
                            ? '1px solid rgba(59,130,246,0.18)'
                            : '1px solid rgba(124,58,237,0.18)',
                        fontSize: 19,
                      }}
                    >
                      {inviteOnly ? (
                        <Lock
                          size={19}
                          style={{
                            color:
                              '#60a5fa',
                          }}
                        />
                      ) : (
                        getRoomIcon(room)
                      )}
                    </div>

                    <div
                      style={{
                        minWidth: 0,
                      }}
                    >
                      <h2
                        style={{
                          margin: 0,
                          color: '#fff',
                          fontSize: 16,
                          fontWeight: 700,
                          lineHeight: 1.35,
                          overflow:
                            'hidden',
                          textOverflow:
                            'ellipsis',
                          whiteSpace:
                            'nowrap',
                        }}
                        title={
                          room.title
                        }
                      >
                        {room.title ||
                          'Untitled Team Room'}
                      </h2>

                      <p
                        style={{
                          margin:
                            '5px 0 0',
                          color:
                            'rgba(255,255,255,0.42)',
                          fontSize: 11,
                        }}
                      >
                        Collaborative
                        Team Room
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      flexShrink: 0,
                      display:
                        'inline-flex',
                      alignItems:
                        'center',
                      gap: 5,
                      padding:
                        '5px 8px',
                      borderRadius: 7,
                      background:
                        inviteOnly
                          ? 'rgba(124,58,237,0.12)'
                          : 'rgba(255,255,255,0.05)',
                      border:
                        inviteOnly
                          ? '1px solid rgba(124,58,237,0.22)'
                          : '1px solid rgba(255,255,255,0.07)',
                      color:
                        inviteOnly
                          ? '#c4b5fd'
                          : 'rgba(255,255,255,0.58)',
                      fontSize: 9,
                      fontWeight: 700,
                      textTransform:
                        'uppercase',
                      letterSpacing:
                        '0.04em',
                    }}
                  >
                    {inviteOnly && (
                      <Lock size={10} />
                    )}

                    {getAccessLabel(
                      room.access
                    )}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 24,
                    display: 'flex',
                    flexDirection:
                      'column',
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems:
                        'center',
                      justifyContent:
                        'space-between',
                      gap: 15,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems:
                          'center',
                        gap: 8,
                        color:
                          'rgba(255,255,255,0.38)',
                        fontSize: 11,
                      }}
                    >
                      <User
                        size={13}
                      />
                      <span>
                        Host
                      </span>
                    </div>

                    <span
                      style={{
                        color: '#fff',
                        fontSize: 11,
                        fontWeight: 600,
                        textAlign:
                          'right',
                      }}
                    >
                      {room.host ||
                        'Unknown Host'}
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems:
                        'center',
                      justifyContent:
                        'space-between',
                      gap: 15,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems:
                          'center',
                        gap: 8,
                        color:
                          'rgba(255,255,255,0.38)',
                        fontSize: 11,
                      }}
                    >
                      <BookOpen
                        size={13}
                      />
                      <span>
                        Course
                      </span>
                    </div>

                    <span
                      style={{
                        color: '#fff',
                        fontSize: 11,
                        fontWeight: 600,
                        textAlign:
                          'right',
                        maxWidth:
                          '62%',
                        overflow:
                          'hidden',
                        textOverflow:
                          'ellipsis',
                        whiteSpace:
                          'nowrap',
                      }}
                      title={
                        room.course
                      }
                    >
                      {room.course ||
                        'General Study'}
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems:
                        'center',
                      justifyContent:
                        'space-between',
                      gap: 15,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems:
                          'center',
                        gap: 8,
                        color:
                          'rgba(255,255,255,0.38)',
                        fontSize: 11,
                      }}
                    >
                      <ShieldAlert
                        size={13}
                      />
                      <span>
                        Admission
                      </span>
                    </div>

                    <span
                      style={{
                        color:
                          inviteOnly
                            ? '#93c5fd'
                            : 'rgba(255,255,255,0.72)',
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      {getAccessDescription(
                        room.access
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 22,
                  paddingTop: 16,
                  borderTop:
                    '1px solid rgba(255,255,255,0.07)',
                  display: 'flex',
                  alignItems:
                    'center',
                  justifyContent:
                    'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems:
                        'baseline',
                      gap: 4,
                    }}
                  >
                    <span
                      style={{
                        color:
                          isFull
                            ? '#fca5a5'
                            : '#fff',
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      {activeCount}
                    </span>

                    <span
                      style={{
                        color:
                          'rgba(255,255,255,0.38)',
                        fontSize: 13,
                      }}
                    >
                      /
                    </span>

                    <span
                      style={{
                        color:
                          'rgba(255,255,255,0.5)',
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      {capacity ||
                        '—'}
                    </span>
                  </div>

                  <p
                    style={{
                      margin:
                        '3px 0 0',
                      color:
                        'rgba(255,255,255,0.32)',
                      fontSize: 9,
                    }}
                  >
                    {isFull
                      ? 'Room full'
                      : 'Participants'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    room.access === 'Invite'
                      ? requestRoomAccess(room)
                      : enterWaitingRoom(room)
                  }
                  disabled={
                    isFull &&
                    !hostRoom
                  }
                  style={{
                    minWidth: 118,
                    height: 40,
                    padding:
                      '0 15px',
                    border: 'none',
                    borderRadius: 10,
                    display: 'flex',
                    alignItems:
                      'center',
                    justifyContent:
                      'center',
                    gap: 7,
                    cursor:
                      isFull &&
                      !hostRoom
                        ? 'not-allowed'
                        : 'pointer',
                    background:
                      isFull &&
                      !hostRoom
                        ? 'rgba(255,255,255,0.08)'
                        : '#1476d4',
                    color:
                      isFull &&
                      !hostRoom
                        ? 'rgba(255,255,255,0.35)'
                        : '#fff',
                    fontSize: 11,
                    fontWeight: 700,
                    transition:
                      'all 150ms ease',
                    opacity:
                      isFull &&
                      !hostRoom
                        ? 0.7
                        : 1,
                  }}
                  onMouseEnter={(
                    event
                  ) => {
                    if (
                      isFull &&
                      !hostRoom
                    )
                      return

                    event.currentTarget.style.background =
                      '#1983e6'

                    event.currentTarget.style.transform =
                      'translateY(-1px)'
                  }}
                  onMouseLeave={(
                    event
                  ) => {
                    if (
                      isFull &&
                      !hostRoom
                    )
                      return

                    event.currentTarget.style.background =
                      '#1476d4'

                    event.currentTarget.style.transform =
                      'translateY(0)'
                  }}
                >
                  {inviteOnly ? (
                    <Lock
                      size={13}
                    />
                  ) : (
                    <ArrowRight
                      size={13}
                    />
                  )}

                  {isFull &&
                  !hostRoom
                    ? 'Room Full'
                    : inviteOnly
                      ? 'Request Access'
                      : 'Join Room'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  /*
  |--------------------------------------------------------------------------
  | NEW: WAITING ROOM
  |--------------------------------------------------------------------------
  */

  if (waitingRoom) {
    return (
      <div
        style={{
          width: '100%',
          minHeight:
            'calc(100vh - 56px)',
          padding: 28,
          boxSizing:
            'border-box',
          background:
            '#07070a',
          color: '#fff',
          position:
            'relative',
          overflow:
            'hidden',
        }}
      >
        <audio
          ref={waitingMusicRef}
          src={waitingMusicSource ? `/sounds/${waitingMusicSource}` : undefined}
          loop
          preload="auto"
          aria-hidden="true"
          style={{ display: 'none' }}
        />

        {/*
        --------------------------------------------------------------------
        Ambient background
        --------------------------------------------------------------------
        */}

        <div
          style={{
            position:
              'absolute',
            width: 420,
            height: 420,
            borderRadius:
              '50%',
            background:
              'rgba(20,118,212,0.08)',
            filter:
              'blur(80px)',
            top: -160,
            left: -120,
            pointerEvents:
              'none',
          }}
        />

        <div
          style={{
            position:
              'absolute',
            width: 360,
            height: 360,
            borderRadius:
              '50%',
            background:
              'rgba(124,58,237,0.06)',
            filter:
              'blur(90px)',
            bottom: -160,
            right: -100,
            pointerEvents:
              'none',
          }}
        />

        {/*
        --------------------------------------------------------------------
        Header
        --------------------------------------------------------------------
        */}

        <div
          style={{
            position:
              'relative',
            zIndex: 2,
            display: 'flex',
            alignItems:
              'center',
            justifyContent:
              'space-between',
            gap: 15,
            marginBottom:
              20,
            flexWrap:
              'wrap',
          }}
        >
          <div>
            <div
              style={{
                display:
                  'flex',
                alignItems:
                  'center',
                gap: 8,
                marginBottom:
                  7,
              }}
            >
              <Clock
                size={15}
                style={{
                  color:
                    '#60a5fa',
                }}
              />

              <span
                style={{
                  color:
                    'rgba(255,255,255,0.4)',
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform:
                    'uppercase',
                  letterSpacing:
                    '0.12em',
                }}
              >
                Waiting Room
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                color: '#fff',
                fontSize: 25,
                fontWeight: 700,
              }}
            >
              {waitingRoom.title ||
                'Team Room'}
            </h1>

            <p
              style={{
                margin:
                  '6px 0 0',
                color:
                  'rgba(255,255,255,0.4)',
                fontSize: 11,
              }}
            >
              {waitingRoom.course ||
                'General Study'}
              {' · '}
              Host:{' '}
              {waitingRoom.host ||
                'Unknown'}
            </p>
          </div>

          <div
            style={{
              display:
                'flex',
              alignItems:
                'center',
              gap: 9,
            }}
          >
            <button
              type="button"
              onClick={
                toggleWaitingMusic
              }
              style={{
                width: 38,
                height: 38,
                display:
                  'flex',
                alignItems:
                  'center',
                justifyContent:
                  'center',
                borderRadius:
                  10,
                border:
                  '1px solid rgba(255,255,255,0.08)',
                background:
                  'rgba(255,255,255,0.04)',
                color:
                  waitingMusicPlaying
                    ? '#60a5fa'
                    : 'rgba(255,255,255,0.4)',
                cursor:
                  'pointer',
              }}
              title={
                waitingMusicPlaying
                  ? 'Mute waiting room music'
                  : 'Play waiting room music'
              }
            >
              {waitingMusicPlaying ? (
                <Volume2
                  size={15}
                />
              ) : (
                <VolumeX
                  size={15}
                />
              )}
            </button>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                color: 'rgba(255,255,255,0.4)',
                fontSize: 9,
              }}
              title="Waiting room volume"
            >
              <Volume2 size={13} />
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={waitingMusicVolume}
                onChange={changeWaitingMusicVolume}
                aria-label="Waiting room volume"
                style={{
                  width: 82,
                  accentColor: '#60a5fa',
                  cursor: 'pointer',
                }}
              />
            </label>

            <button
              type="button"
              onClick={
                leaveWaitingRoom
              }
              style={{
                display:
                  'flex',
                alignItems:
                  'center',
                gap: 7,
                height: 38,
                padding:
                  '0 13px',
                borderRadius:
                  9,
                background:
                  'rgba(248,113,113,0.06)',
                border:
                  '1px solid rgba(248,113,113,0.15)',
                color:
                  'rgba(248,113,113,0.82)',
                cursor:
                  'pointer',
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              <LogOut
                size={13}
              />
              Leave
            </button>
          </div>
        </div>

        {/*
        --------------------------------------------------------------------
        Main waiting room
        --------------------------------------------------------------------
        */}

        <div
          style={{
            position:
              'relative',
            zIndex: 2,
            display:
              'grid',
            gridTemplateColumns:
              'minmax(0, 1fr) 330px',
            gap: 18,
            alignItems:
              'stretch',
          }}
        >
          {/*
          ------------------------------------------------------------------
          Left waiting area
          ------------------------------------------------------------------
          */}

          <div
            style={{
              minHeight:
                560,
              borderRadius:
                20,
              border:
                '1px solid rgba(255,255,255,0.09)',
              background:
                isHost(waitingRoom)
                  ? 'rgba(8,10,15,0.45)'
                  : 'linear-gradient(145deg, rgba(17,24,39,0.95), rgba(8,10,15,0.98))',
              position: 'relative',
              overflow: 'hidden',
              display:
                'flex',
              flexDirection:
                'column',
              alignItems:
                'center',
              justifyContent:
                'center',
              padding: 40,
              textAlign:
                'center',
              boxShadow:
                '0 25px 70px rgba(0,0,0,0.25)',
            }}
          >
            {isHost(waitingRoom) && (
              <>
                <video
                  src="/video/waitingroommotion.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: 0,
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(4,8,16,0.58)',
                    zIndex: 0,
                  }}
                />
              </>
            )}

            <div
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
            <h2
              style={{
                margin:
                  '0 0 10px',
                fontSize: 24,
                fontWeight: 700,
                color: '#fff',
              }}
            >
              {isHost(waitingRoom)
                ? 'Host waiting for team members'
                : 'Waiting for the host'}
            </h2>

            <p
              style={{
                margin:
                  '0 auto',
                maxWidth: 470,
                color:
                  'rgba(255,255,255,0.45)',
                fontSize: 12,
                lineHeight: 1.8,
              }}
            >
              {isHost(waitingRoom)
                ? 'You created this Team Room. Wait for your team members, then start the collaborative session when everyone is ready.'
                : startCountdown !== null
                  ? 'The host started the Team Room. Get ready to join the collaborative workspace.'
                  : 'You are in the waiting room. The host will start the collaborative session when everyone is ready.'}
            </p>

            {/*
            Current user
            */}

            <div
              style={{
                marginTop: 28,
                display:
                  'inline-flex',
                alignItems:
                  'center',
                gap: 10,
                padding:
                  '10px 15px',
                borderRadius:
                  12,
                background:
                  'rgba(255,255,255,0.035)',
                border:
                  '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius:
                    '50%',
                  display:
                    'flex',
                  alignItems:
                    'center',
                  justifyContent:
                    'center',
                  background:
                    'rgba(20,118,212,0.14)',
                  color:
                    '#93c5fd',
                  fontSize: 10,
                  fontWeight: 700,
                }}
              >
                {getCurrentUserName()
                  .split(' ')
                  .map(
                    (part) =>
                      part.charAt(
                        0
                      )
                  )
                  .join('')
                  .slice(0, 2)
                  .toUpperCase() ||
                  'ME'}
              </div>

              <div
                style={{
                  textAlign:
                    'left',
                }}
              >
                <p
                  style={{
                    margin: 0,
                    color: '#fff',
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  {getCurrentUserName() ||
                    'You'}
                </p>

                <p
                  style={{
                    margin:
                      '3px 0 0',
                    color:
                      '#4ade80',
                    fontSize: 8,
                  }}
                >
                  {isHost(waitingRoom) ? 'Host' : 'Waiting'}
                </p>
              </div>
            </div>

            {/*
            Host controls
            */}

            {isHost(waitingRoom) ? (
              <div
                style={{
                  marginTop: 30,
                  width: '100%',
                  maxWidth: 360,
                }}
              >
                <div
                  style={{
                    marginBottom:
                      10,
                    padding:
                      '10px 13px',
                    borderRadius:
                      10,
                    background:
                      'rgba(20,118,212,0.07)',
                    border:
                      '1px solid rgba(96,165,250,0.13)',
                    color:
                      'rgba(255,255,255,0.55)',
                    fontSize: 10,
                  }}
                >
                  {startCountdown !== null
                    ? `Team Room starts in ${startCountdown}...`
                    : 'Host waiting for team members.'}
                </div>

                <button
                  type="button"
                  onClick={startSession}
                  disabled={startCountdown !== null}
                  style={{
                    width: '100%',
                    height: 48,
                    border: 'none',
                    borderRadius:
                      12,
                    background:
                      '#1476d4',
                    color: '#fff',
                    cursor:
                      startCountdown !== null
                        ? 'not-allowed'
                        : 'pointer',
                    opacity: startCountdown !== null ? 0.6 : 1,
                    display:
                      'flex',
                    alignItems:
                      'center',
                    justifyContent:
                      'center',
                    gap: 8,
                    fontSize: 12,
                    fontWeight: 700,
                    boxShadow:
                      '0 10px 25px rgba(20,118,212,0.20)',
                  }}
                >
                  <Play
                    size={15}
                    fill="currentColor"
                  />
                  {startCountdown !== null
                    ? `Starting in ${startCountdown}`
                    : 'Start Team Room'}
                </button>
              </div>
            ) : (
              <div
                style={{
                  marginTop: 30,
                  display:
                    'flex',
                  alignItems:
                    'center',
                  gap: 9,
                  color:
                    'rgba(255,255,255,0.35)',
                  fontSize: 10,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius:
                      '50%',
                    background:
                      '#60a5fa',
                    boxShadow:
                      '0 0 10px rgba(96,165,250,0.7)',
                  }}
                />

                {startCountdown !== null
                  ? `Team Room starts in ${startCountdown}...`
                  : 'Waiting for host to start the session...'}
              </div>
            )}
            </div>
          </div>

          {/*
          ------------------------------------------------------------------
          Right participants panel
          ------------------------------------------------------------------
          */}

          <div
            style={{
              borderRadius:
                18,
              background:
                '#111114',
              border:
                '1px solid rgba(255,255,255,0.08)',
              padding: 18,
              display:
                'flex',
              flexDirection:
                'column',
            }}
          >
            <div
              style={{
                display:
                  'flex',
                alignItems:
                  'center',
                justifyContent:
                  'space-between',
                gap: 10,
                paddingBottom:
                  14,
                borderBottom:
                  '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div
                style={{
                  display:
                    'flex',
                  alignItems:
                    'center',
                  gap: 8,
                }}
              >
                <Users
                  size={15}
                  style={{
                    color:
                      '#60a5fa',
                  }}
                />

                <h3
                  style={{
                    margin: 0,
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  Waiting Participants
                </h3>
              </div>

              <span
                style={{
                  color:
                    'rgba(255,255,255,0.4)',
                  fontSize: 10,
                  fontWeight: 600,
                }}
              >
                {waitingParticipants.length}/
                {waitingRoom.capacity ||
                  '—'}
              </span>
            </div>

            <div
              style={{
                marginTop: 14,
                flex: 1,
                overflowY:
                  'auto',
              }}
            >
              {waitingParticipants.length ===
              0 ? (
                <div
                  style={{
                    padding: 30,
                    textAlign:
                      'center',
                    color:
                      'rgba(255,255,255,0.3)',
                    fontSize: 10,
                  }}
                >
                  <Users
                    size={25}
                    style={{
                      margin:
                        '0 auto 10px',
                      opacity: 0.35,
                    }}
                  />

                  <p
                    style={{
                      margin: 0,
                    }}
                  >
                    No participants
                    waiting yet.
                  </p>
                </div>
              ) : (
                <div
                  style={{
                    display:
                      'flex',
                    flexDirection:
                      'column',
                    gap: 8,
                  }}
                >
                  {waitingParticipants.map(
                    (
                      participant,
                      index
                    ) => {
                      const participantName =
                        participant?.name ||
                        participant?.fullName ||
                        participant?.username ||
                        'Participant'

                      const initials =
                        participantName
                          .split(' ')
                          .map(
                            (part) =>
                              part.charAt(
                                0
                              )
                          )
                          .join('')
                          .slice(
                            0,
                            2
                          )
                          .toUpperCase()

                      const participantIsHost =
                        participantName
                          .toLowerCase() ===
                        String(
                          waitingRoom.host ||
                            ''
                        ).toLowerCase()

                      return (
                        <div
                          key={
                            participant?.id ||
                            participant?.email ||
                            `${participantName}-${index}`
                          }
                          style={{
                            display:
                              'flex',
                            alignItems:
                              'center',
                            gap: 10,
                            padding:
                              '11px 10px',
                            borderRadius:
                              11,
                            background:
                              participantIsHost
                                ? 'rgba(20,118,212,0.08)'
                                : 'rgba(255,255,255,0.025)',
                            border:
                              participantIsHost
                                ? '1px solid rgba(96,165,250,0.14)'
                                : '1px solid rgba(255,255,255,0.04)',
                          }}
                        >
                          <div
                            style={{
                              width: 34,
                              height: 34,
                              flexShrink: 0,
                              borderRadius:
                                '50%',
                              display:
                                'flex',
                              alignItems:
                                'center',
                              justifyContent:
                                'center',
                              background:
                                participantIsHost
                                  ? 'rgba(20,118,212,0.16)'
                                  : 'rgba(124,58,237,0.12)',
                              color:
                                participantIsHost
                                  ? '#93c5fd'
                                  : '#c4b5fd',
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            {initials}
                          </div>

                          <div
                            style={{
                              minWidth: 0,
                              flex: 1,
                            }}
                          >
                            <p
                              style={{
                                margin: 0,
                                color: '#fff',
                                fontSize: 10,
                                fontWeight: 600,
                                overflow:
                                  'hidden',
                                textOverflow:
                                  'ellipsis',
                                whiteSpace:
                                  'nowrap',
                              }}
                            >
                              {participantName}
                            </p>

                            <p
                              style={{
                                margin:
                                  '3px 0 0',
                                color:
                                  participantIsHost
                                    ? '#60a5fa'
                                    : '#4ade80',
                                fontSize: 8,
                              }}
                            >
                              {participantIsHost
                                ? 'Host'
                                : 'Waiting'}
                            </p>
                          </div>

                          <div
                            style={{
                              width: 7,
                              height: 7,
                              flexShrink: 0,
                              borderRadius:
                                '50%',
                              background:
                                participantIsHost
                                  ? '#60a5fa'
                                  : '#4ade80',
                              boxShadow:
                                participantIsHost
                                  ? '0 0 8px rgba(96,165,250,0.5)'
                                  : '0 0 8px rgba(74,222,128,0.45)',
                            }}
                          />
                        </div>
                      )
                    }
                  )}
                </div>
              )}
            </div>

            {/*
            Music status
            */}

            <div
              style={{
                marginTop: 14,
                padding:
                  '10px 11px',
                borderRadius:
                  10,
                background:
                  'rgba(255,255,255,0.025)',
                border:
                  '1px solid rgba(255,255,255,0.04)',
                display:
                  'flex',
                alignItems:
                  'center',
                gap: 8,
              }}
            >
              <Music
                size={13}
                style={{
                  color:
                    waitingMusicPlaying
                      ? '#60a5fa'
                      : 'rgba(255,255,255,0.25)',
                }}
              />

              <span
                style={{
                  color:
                    'rgba(255,255,255,0.4)',
                  fontSize: 9,
                }}
              >
                {waitingMusicPlaying
                  ? 'Waiting room music playing'
                  : 'Waiting room music off'}
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  /*
  |--------------------------------------------------------------------------
  | ROOM GRID VIEW
  |--------------------------------------------------------------------------
  */

  if (!activeRoom) {
    return (
      <div
        style={{
          width: '100%',
          minHeight:
            'calc(100vh - 56px)',
          padding: '28px',
          boxSizing:
            'border-box',
          background:
            '#07070a',
          color: '#fff',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems:
              'flex-end',
            justifyContent:
              'space-between',
            gap: 20,
            marginBottom:
              24,
            flexWrap:
              'wrap',
          }}
        >
          <div>
            <div
              style={{
                display:
                  'flex',
                alignItems:
                  'center',
                gap: 10,
                marginBottom:
                  7,
              }}
            >
              <Users
                size={19}
                style={{
                  color:
                    '#a78bfa',
                }}
              />

              <span
                style={{
                  color:
                    'rgba(255,255,255,0.42)',
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform:
                    'uppercase',
                  letterSpacing:
                    '0.12em',
                }}
              >
                Collaborative Learning
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                color: '#fff',
                fontSize: 27,
                fontWeight: 700,
                letterSpacing:
                  '-0.025em',
              }}
            >
              Team Rooms
            </h1>

            <p
              style={{
                margin:
                  '7px 0 0',
                color:
                  'rgba(255,255,255,0.38)',
                fontSize: 12,
              }}
            >
              Join a collaborative
              study room or request
              access to an invite-only
              room.
            </p>
          </div>

          {rooms.length > 0 && (
            <div
              style={{
                position:
                  'relative',
                width: 260,
                maxWidth:
                  '100%',
              }}
            >
              <Search
                size={14}
                style={{
                  position:
                    'absolute',
                  left: 13,
                  top: '50%',
                  transform:
                    'translateY(-50%)',
                  color:
                    'rgba(255,255,255,0.3)',
                }}
              />

              <input
                type="text"
                value={
                  searchQuery
                }
                onChange={(
                  event
                ) =>
                  setSearchQuery(
                    event.target
                      .value
                  )
                }
                placeholder="Search rooms..."
                style={{
                  width: '100%',
                  height: 40,
                  boxSizing:
                    'border-box',
                  padding:
                    '0 14px 0 37px',
                  borderRadius:
                    11,
                  outline: 'none',
                  background:
                    '#111114',
                  border:
                    '1px solid rgba(255,255,255,0.09)',
                  color: '#fff',
                  fontSize: 11,
                }}
              />
            </div>
          )}
        </div>

        {rooms.length > 0 && (
          <div
            style={{
              display:
                'flex',
              alignItems:
                'center',
              gap: 8,
              marginBottom:
                16,
              color:
                'rgba(255,255,255,0.38)',
              fontSize: 10,
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius:
                  '50%',
                background:
                  '#4ade80',
              }}
            />

            {filteredRooms.length}{' '}
            {filteredRooms.length ===
            1
              ? 'room'
              : 'rooms'}{' '}
            available
          </div>
        )}

        {renderRoomGrid()}

        {/*
        |--------------------------------------------------------------------------
        | Access Request Modal
        |--------------------------------------------------------------------------
        */}

        {requestModal.open &&
          requestModal.room && (
            <div
              style={{
                position:
                  'fixed',
                inset: 0,
                zIndex: 100,
                display:
                  'flex',
                alignItems:
                  'center',
                justifyContent:
                  'center',
                padding: 20,
                background:
                  'rgba(0,0,0,0.78)',
                backdropFilter:
                  'blur(8px)',
              }}
            >
              <div
                style={{
                  width: '100%',
                  maxWidth: 450,
                  background:
                    '#111116',
                  border:
                    '1px solid rgba(255,255,255,0.10)',
                  borderRadius:
                    18,
                  overflow:
                    'hidden',
                  boxShadow:
                    '0 25px 70px rgba(0,0,0,0.55)',
                }}
              >
                <div
                  style={{
                    display:
                      'flex',
                    alignItems:
                      'center',
                    justifyContent:
                      'space-between',
                    padding:
                      '19px 20px',
                    borderBottom:
                      '1px solid rgba(255,255,255,0.07)',
                  }}
                >
                  <div
                    style={{
                      display:
                        'flex',
                      alignItems:
                        'center',
                      gap: 11,
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius:
                          11,
                        display:
                          'flex',
                        alignItems:
                          'center',
                        justifyContent:
                          'center',
                        background:
                          'rgba(59,130,246,0.10)',
                        border:
                          '1px solid rgba(59,130,246,0.18)',
                      }}
                    >
                      <Lock
                        size={17}
                        style={{
                          color:
                            '#60a5fa',
                        }}
                      />
                    </div>

                    <div>
                      <h2
                        style={{
                          margin: 0,
                          color: '#fff',
                          fontSize: 14,
                          fontWeight: 700,
                        }}
                      >
                        Request Room Access
                      </h2>

                      <p
                        style={{
                          margin:
                            '4px 0 0',
                          color:
                            'rgba(255,255,255,0.38)',
                          fontSize: 10,
                        }}
                      >
                        Host approval is required
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setRequestModal(
                        {
                          open: false,
                          room: null,
                        }
                      )
                    }
                    style={{
                      width: 32,
                      height: 32,
                      display:
                        'flex',
                      alignItems:
                        'center',
                      justifyContent:
                        'center',
                      border: 'none',
                      borderRadius:
                        8,
                      background:
                        'rgba(255,255,255,0.05)',
                      color:
                        'rgba(255,255,255,0.45)',
                      cursor:
                        'pointer',
                    }}
                  >
                    <X
                      size={15}
                    />
                  </button>
                </div>

                <div
                  style={{
                    padding: 20,
                  }}
                >
                  <div
                    style={{
                      padding: 14,
                      borderRadius:
                        12,
                      background:
                        'rgba(255,255,255,0.035)',
                      border:
                        '1px solid rgba(255,255,255,0.06)',
                      marginBottom:
                        18,
                    }}
                  >
                    <p
                      style={{
                        margin:
                          '0 0 5px',
                        color:
                          'rgba(255,255,255,0.35)',
                        fontSize: 9,
                        textTransform:
                          'uppercase',
                        letterSpacing:
                          '0.08em',
                      }}
                    >
                      Team Room
                    </p>

                    <p
                      style={{
                        margin: 0,
                        color: '#fff',
                        fontSize: 14,
                        fontWeight: 700,
                      }}
                    >
                      {
                        requestModal
                          .room
                          .title
                      }
                    </p>

                    <div
                      style={{
                        display:
                          'flex',
                        gap: 18,
                        marginTop: 10,
                        flexWrap:
                          'wrap',
                      }}
                    >
                      <span
                        style={{
                          color:
                            'rgba(255,255,255,0.45)',
                          fontSize: 10,
                        }}
                      >
                        Host:{' '}
                        <strong
                          style={{
                            color:
                              '#fff',
                          }}
                        >
                          {requestModal
                            .room
                            .host ||
                            'Unknown'}
                        </strong>
                      </span>

                      <span
                        style={{
                          color:
                            'rgba(255,255,255,0.45)',
                          fontSize: 10,
                        }}
                      >
                        Course:{' '}
                        <strong
                          style={{
                            color:
                              '#fff',
                          }}
                        >
                          {requestModal
                            .room
                            .course ||
                            'General Study'}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <label
                    style={{
                      display:
                        'block',
                      marginBottom:
                        7,
                      color:
                        'rgba(255,255,255,0.6)',
                      fontSize: 10,
                      fontWeight: 600,
                    }}
                  >
                    Message to host{' '}
                    <span
                      style={{
                        color:
                          'rgba(255,255,255,0.25)',
                        fontWeight:
                          400,
                      }}
                    >
                      (optional)
                    </span>
                  </label>

                  <textarea
                    value={
                      requestMessage
                    }
                    onChange={(
                      event
                    ) =>
                      setRequestMessage(
                        event.target
                          .value
                      )
                    }
                    placeholder="Tell the host why you would like to join..."
                    rows={4}
                    style={{
                      width:
                        '100%',
                      boxSizing:
                        'border-box',
                      resize:
                        'vertical',
                      minHeight:
                        95,
                      padding: 12,
                      borderRadius:
                        11,
                      outline:
                        'none',
                      background:
                        '#08080b',
                      border:
                        '1px solid rgba(255,255,255,0.09)',
                      color: '#fff',
                      fontSize: 11,
                      lineHeight:
                        1.5,
                    }}
                  />

                  <div
                    style={{
                      display:
                        'flex',
                      gap: 9,
                      marginTop:
                        17,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setRequestModal(
                          {
                            open: false,
                            room: null,
                          }
                        )
                      }
                      style={{
                        flex: 1,
                        height: 40,
                        borderRadius:
                          10,
                        background:
                          'rgba(255,255,255,0.05)',
                        border:
                          '1px solid rgba(255,255,255,0.08)',
                        color:
                          'rgba(255,255,255,0.75)',
                        cursor:
                          'pointer',
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      Cancel
                    </button>

                    <button
                      type="button"
                      onClick={
                        confirmAccessRequest
                      }
                      style={{
                        flex: 1.5,
                        height: 40,
                        border: 'none',
                        borderRadius:
                          10,
                        background:
                          '#1476d4',
                        color: '#fff',
                        cursor:
                          'pointer',
                        fontSize: 11,
                        fontWeight: 700,
                        display:
                          'flex',
                        alignItems:
                          'center',
                        justifyContent:
                          'center',
                        gap: 7,
                      }}
                    >
                      <UserPlus
                        size={14}
                      />
                      Send Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
      </div>
    )
  }

  /*
  |--------------------------------------------------------------------------
  | ACTIVE ROOM WORKSPACE
  |--------------------------------------------------------------------------
  */

  const roomParticipants =
    getRoomParticipants(
      activeRoom
    )
  const activeContributorCount = roomParticipants.some(
    (participant) => participant?.status
  )
    ? roomParticipants.filter((participant) => participant.status === 'active').length
    : roomParticipants.length

  const updateStoredRoom = (updateRoom) => {
    const existingRooms = JSON.parse(
      localStorage.getItem('custom_study_sessions') || '[]'
    )
    const updatedRooms = existingRooms.map((room) =>
      String(room.id) === String(activeRoom.id) ? updateRoom(room) : room
    )
    localStorage.setItem('custom_study_sessions', JSON.stringify(updatedRooms))
    window.dispatchEvent(new Event('teamRoomsUpdated'))
    setRooms(updatedRooms)
    return updatedRooms.find((room) => String(room.id) === String(activeRoom.id))
  }

  const leaveActiveRoom = () => {
    updateStoredRoom((room) => {
      const participants = Array.isArray(room.participants)
        ? room.participants.filter((participant) => !participantMatchesCurrentUser(participant))
        : []
      return { ...room, participants, activeUsers: participants.length }
    })
    setActiveRoom(null)
    setShowWhiteboard(false)
  }

  const deleteActiveRoom = () => {
    if (!isHost(activeRoom)) {
      alert('Only the host can permanently delete this Team Room.')
      return
    }

    if (!window.confirm('Are you sure you want to permanently delete this Team Room?')) return

    const existingRooms = JSON.parse(
      localStorage.getItem('custom_study_sessions') || '[]'
    )
    const updatedRooms = existingRooms.filter(
      (room) => String(room.id) !== String(activeRoom.id)
    )
    localStorage.setItem('custom_study_sessions', JSON.stringify(updatedRooms))
    window.dispatchEvent(new Event('teamRoomsUpdated'))
    setRooms(updatedRooms)
    setActiveRoom(null)
    setShowWhiteboard(false)
  }

  const removeRoomMember = (participant) => {
    if (!isHost(activeRoom) || participant?.isHost) return
    const participantName = participant.name || participant.fullName || participant.username || 'this member'
    if (!window.confirm(`Are you sure you want to remove ${participantName} from this Team Room?`)) return

    updateStoredRoom((room) => {
      const participants = Array.isArray(room.participants)
        ? room.participants.filter((member) => {
            if (participant.id && member.id) return String(member.id) !== String(participant.id)
            if (participant.email && member.email) return member.email.toLowerCase() !== participant.email.toLowerCase()
            return member.name !== participant.name
          })
        : []
      return { ...room, participants, activeUsers: participants.length }
    })
    setActiveRoom((room) => ({ ...room, participants: roomParticipants.filter((member) => member !== participant) }))
  }

  const addRoomMember = () => {
    if (!isHost(activeRoom)) return

    const name = newMemberName.trim()
    const email = newMemberEmail.trim()
    if (!name || !email) return

    const updatedRoom = updateStoredRoom((room) => {
      const participants = Array.isArray(room.participants) ? [...room.participants] : []
      const alreadyAdded = participants.some((participant) =>
        (email && participant.email?.toLowerCase() === email.toLowerCase()) ||
        participant.name?.toLowerCase() === name.toLowerCase()
      )
      if (alreadyAdded) return room

      const nextParticipants = [
        ...participants,
        {
          id: `participant-${Date.now()}`,
          name,
          email,
          joinedAt: new Date().toISOString(),
          status: 'active',
        },
      ]
      return { ...room, participants: nextParticipants, activeUsers: nextParticipants.length }
    })
    if (updatedRoom) {
      setActiveRoom(updatedRoom)
      setNewMemberName('')
      setNewMemberEmail('')
      setShowAddMemberForm(false)
    }
  }

  return (
    <div
      style={{
        width: '100%',
        minHeight:
          'calc(100vh - 56px)',
        padding: '28px',
        boxSizing:
          'border-box',
        background:
          '#07070a',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          order: 2,
          marginBottom: 18,
          padding: '18px 22px 20px',
          position: 'relative',
          overflow: 'hidden',
          isolation: 'isolate',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: 20,
          background: timerMode === 'Focus' ? 'radial-gradient(circle at 50% 0%, rgba(53,211,153,0.08), transparent 38%), #0d1019' : 'rgba(7,10,15,0.50)',
          boxShadow: '0 18px 45px rgba(0,0,0,0.20)',
        }}
      >
        {timerMode !== 'Focus' && phaseCountdown === null && (
          <>
            <video
              key={timerMode}
              src={`/video/${timerMode === 'Short Break' ? 'shortbreak' : 'longbreak'}.mp4`}
              autoPlay
              loop
              muted
              playsInline
              aria-hidden="true"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
            />
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(4,8,16,0.62)', zIndex: 0 }} />
          </>
        )}
        <audio ref={breakAudioRef} loop preload="auto" aria-hidden="true" style={{ display: 'none' }} />
        <audio ref={phaseAudioRef} src="/sounds/pomodorotimer.mp3" preload="auto" aria-hidden="true" style={{ display: 'none' }} />

        {phaseCountdown !== null && (
          <div style={{ position: 'relative', zIndex: 1, minHeight: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#eef2ff', fontSize: 96, fontWeight: 800, lineHeight: 1 }}>
            {phaseCountdown}
          </div>
        )}

        <div style={{ display: phaseCountdown === null ? 'flex' : 'none', position: 'relative', zIndex: 1, justifyContent: 'center', marginBottom: 20 }}>
          <div style={{ display: 'flex', padding: 4, borderRadius: 999, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.10)' }}>
            {Object.keys(timerDurations).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => selectTimerMode(mode)}
                style={{
                  border: 'none',
                  borderRadius: 999,
                  padding: '10px 22px',
                  background: timerMode === mode ? '#45d6a3' : 'transparent',
                  color: timerMode === mode ? '#07130f' : 'rgba(255,255,255,0.60)',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: phaseCountdown === null ? 'grid' : 'none', position: 'relative', zIndex: 1, gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 18, alignItems: 'center' }}>
          {[
            ['Focus', timerDurations.Focus],
            ['Short Break', timerDurations['Short Break']],
            ['Long Break', timerDurations['Long Break']],
          ].map(([mode, duration]) => {
            const seconds = mode === timerMode ? timerSeconds : duration
            const minutes = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
            const isSelected = mode === timerMode

            return (
              <div key={mode} style={{ textAlign: 'center' }}>
                <div
                  style={{
                    width: 'min(100%, 87px)',
                    aspectRatio: '1',
                    boxSizing: 'border-box',
                    margin: '0 auto 10px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: `8px solid ${isSelected ? '#45d6a3' : 'rgba(255,255,255,0.12)'}`,
                    background: 'radial-gradient(circle, rgba(255,255,255,0.09), rgba(255,255,255,0.025))',
                    boxShadow: isSelected ? '0 0 30px rgba(69,214,163,0.20)' : 'none',
                    color: '#eef2ff',
                    fontSize: 'clamp(13px, 3vw, 20px)',
                    fontWeight: 800,
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    letterSpacing: 0,
                  }}
                >
                  {minutes}
                </div>
                <span style={{ color: isSelected ? '#45d6a3' : 'rgba(255,255,255,0.45)', fontSize: 11, fontWeight: 700, textTransform: 'uppercase' }}>
                  {mode}
                </span>
              </div>
            )
          })}
        </div>

        <div style={{ display: phaseCountdown === null ? 'flex' : 'none', position: 'relative', zIndex: 1, alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 16 }}>
          <div style={{ display: 'flex', gap: 7 }}>
            {Array.from({ length: Number(activeRoom?.cycles) || 4 }).map((_, index) => (
              <span key={index} style={{ width: 10, height: 10, borderRadius: '50%', background: index < timerCycle ? '#45d6a3' : 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.18)' }} />
            ))}
          </div>
          <span style={{ color: 'rgba(255,255,255,0.48)', fontSize: 11, fontWeight: 700 }}>CYCLES: {Number(activeRoom?.cycles) || 4}</span>
          <button type="button" onClick={resetTimer} title="Reset timer" aria-label="Reset timer" style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.72)', cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
            <RotateCcw size={16} />
          </button>
          <button type="button" onClick={timerRunning ? () => setTimerRunning(false) : startTimer} style={{ minWidth: 220, height: 48, border: 'none', borderRadius: 12, background: '#45d6a3', color: '#07130f', cursor: 'pointer', fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Play size={15} fill="currentColor" />
            {timerRunning ? 'PAUSE FOCUS' : 'START FOCUS'}
          </button>
        </div>
      </div>

      <div
        style={{
          order: 1,
          marginBottom: 18,
          display: 'flex',
          alignItems:
            'center',
          justifyContent:
            'space-between',
          gap: 15,
          flexWrap:
            'wrap',
        }}
      >
        <div>
          <div
            style={{
              display:
                'flex',
              alignItems:
                'center',
              gap: 9,
              marginBottom:
                5,
            }}
          >
            {activeRoom.access ===
              'Invite' && (
              <Lock
                size={14}
                style={{
                  color:
                    '#60a5fa',
                }}
              />
            )}

            <span
              style={{
                color:
                  'rgba(255,255,255,0.38)',
                fontSize: 10,
                fontWeight: 700,
                textTransform:
                  'uppercase',
                letterSpacing:
                  '0.1em',
              }}
            >
              Team Room
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              color: '#fff',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {activeRoom.title}
          </h1>

          <p
            style={{
              margin:
                '5px 0 0',
              color:
                'rgba(255,255,255,0.4)',
              fontSize: 11,
            }}
          >
            {activeRoom.course ||
              'General Study'}
            {' · '}
            Host:{' '}
            {activeRoom.host ||
              'Unknown'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {isHost(activeRoom) && (
            <button
              type="button"
              onClick={deleteActiveRoom}
              style={{
                height: 37,
                padding: '0 13px',
                borderRadius: 9,
                border: '1px solid rgba(248,113,113,0.22)',
                background: 'rgba(248,113,113,0.08)',
                color: '#f87171',
                cursor: 'pointer',
                fontSize: 10,
                fontWeight: 700,
              }}
            >
              Delete Team Room
            </button>
          )}
          <button
            type="button"
            onClick={leaveActiveRoom}
            style={{
            display:
              'flex',
            alignItems:
              'center',
            gap: 7,
            height: 37,
            padding:
              '0 13px',
            borderRadius: 9,
            background:
              'rgba(248,113,113,0.06)',
            border:
              '1px solid rgba(248,113,113,0.15)',
            color:
              'rgba(248,113,113,0.82)',
            cursor:
              'pointer',
            fontSize: 10,
            fontWeight: 700,
          }}
          >
            <LogOut size={13} />
            Leave Room
          </button>
        </div>
      </div>

      <div
        style={{
          order: 3,
          display:
            'grid',
          gridTemplateColumns:
            'minmax(0, 1fr) 280px',
          gap: 18,
          alignItems:
            'start',
        }}
      >
        <div
          style={{
            display:
              'flex',
            flexDirection:
              'column',
            gap: 16,
            minWidth: 0,
          }}
        >
          <ChatPanel
            roomId={activeRoom.id}
            activeContributors={activeContributorCount}
          />

          {showWhiteboard ? (
            <>
              <Whiteboard />

              <button
                type="button"
                onClick={() =>
                  setShowWhiteboard(
                    false
                  )
                }
                style={{
                  width:
                    '100%',
                  height: 38,
                  borderRadius:
                    9,
                  border:
                    '1px solid rgba(255,255,255,0.08)',
                  background:
                    'rgba(255,255,255,0.04)',
                  color:
                    'rgba(255,255,255,0.55)',
                  cursor:
                    'pointer',
                  fontSize: 10,
                  fontWeight: 600,
                }}
              >
                Collapse Whiteboard
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() =>
                setShowWhiteboard(
                  true
                )
              }
              style={{
                minHeight: 190,
                width: '100%',
                borderRadius:
                  14,
                border:
                  '1px solid rgba(255,255,255,0.08)',
                background:
                  'linear-gradient(145deg, #111116, #0c0c0f)',
                cursor:
                  'pointer',
                display:
                  'flex',
                alignItems:
                  'center',
                justifyContent:
                  'center',
                padding: 25,
              }}
            >
              <div
                style={{
                  textAlign:
                    'center',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    margin:
                      '0 auto 12px',
                    borderRadius:
                      13,
                    display:
                      'flex',
                    alignItems:
                      'center',
                    justifyContent:
                      'center',
                    background:
                      'rgba(124,58,237,0.09)',
                    border:
                      '1px solid rgba(124,58,237,0.18)',
                    color:
                      '#a78bfa',
                  }}
                >
                  <Pencil
                    size={20}
                  />
                </div>

                <p
                  style={{
                    margin:
                      '0 0 5px',
                    color: '#fff',
                    fontSize: 13,
                    fontWeight: 700,
                  }}
                >
                  Open Collaborative
                  Whiteboard
                </p>

                <p
                  style={{
                    margin: 0,
                    color:
                      'rgba(255,255,255,0.36)',
                    fontSize: 10,
                  }}
                >
                  Sketch ideas,
                  diagrams and
                  project concepts
                  together.
                </p>
              </div>
            </button>
          )}
        </div>

        <div
          style={{
            display:
              'flex',
            flexDirection:
              'column',
            gap: 16,
            minWidth: 0,
          }}
        >
          <LiveSession />

          <MindBridgeSuggestion
            suggestion={{
              title: 'AI Study Twin Hint',
              text: 'Use the whiteboard to connect the key ideas from this Team Room before the session ends.',
            }}
          />

          <div
            style={{
              background: '#111',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 14,
              padding: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Users size={14} style={{ color: 'rgba(255,255,255,0.48)' }} />
                <h3 style={{ margin: 0, color: '#fff', fontSize: 11, fontWeight: 700 }}>Participants</h3>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 9 }}>
                  {getActiveCount(activeRoom)}/{activeRoom.capacity || '—'}
                </span>
                {isHost(activeRoom) && (
                  <button type="button" onClick={() => setShowAddMemberForm((visible) => !visible)} title="Add member" aria-label="Add member" style={{ width: 24, height: 24, border: '1px solid rgba(96,165,250,0.25)', borderRadius: 6, background: 'rgba(96,165,250,0.10)', color: '#60a5fa', cursor: 'pointer', fontSize: 16, lineHeight: 1 }}>
                    +
                  </button>
                )}
              </div>
            </div>

            {isHost(activeRoom) && showAddMemberForm && (
              <div style={{ marginBottom: 12, padding: 12, borderRadius: 10, background: 'rgba(96,165,250,0.06)', border: '1px solid rgba(96,165,250,0.16)' }}>
                <input
                  type="text"
                  value={newMemberName}
                  onChange={(event) => setNewMemberName(event.target.value)}
                  placeholder="Full name"
                  aria-label="New member full name"
                  style={{ width: '100%', boxSizing: 'border-box', height: 34, marginBottom: 8, padding: '0 10px', borderRadius: 7, border: '1px solid rgba(255,255,255,0.12)', background: '#08080b', color: '#fff', fontSize: 10, outline: 'none' }}
                />
                <input
                  type="email"
                  value={newMemberEmail}
                  onChange={(event) => setNewMemberEmail(event.target.value)}
                  placeholder="Email address"
                  aria-label="New member email"
                  style={{ width: '100%', boxSizing: 'border-box', height: 34, marginBottom: 10, padding: '0 10px', borderRadius: 7, border: '1px solid rgba(255,255,255,0.12)', background: '#08080b', color: '#fff', fontSize: 10, outline: 'none' }}
                />
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" onClick={() => { setShowAddMemberForm(false); setNewMemberName(''); setNewMemberEmail('') }} style={{ flex: 1, height: 32, borderRadius: 7, border: '1px solid rgba(255,255,255,0.10)', background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.65)', cursor: 'pointer', fontSize: 10, fontWeight: 600 }}>
                    Cancel
                  </button>
                  <button type="button" onClick={addRoomMember} disabled={!newMemberName.trim() || !newMemberEmail.trim()} style={{ flex: 1, height: 32, border: 'none', borderRadius: 7, background: '#1476d4', color: '#fff', cursor: !newMemberName.trim() || !newMemberEmail.trim() ? 'not-allowed' : 'pointer', opacity: !newMemberName.trim() || !newMemberEmail.trim() ? 0.45 : 1, fontSize: 10, fontWeight: 700 }}>
                    Add Member
                  </button>
                </div>
              </div>
            )}

            {roomParticipants.length === 0 ? (
              <div style={{ padding: 20, borderRadius: 10, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.04)', textAlign: 'center' }}>
                <Users size={22} style={{ color: 'rgba(255,255,255,0.18)', margin: '0 auto 8px' }} />
                <p style={{ margin: 0, color: 'rgba(255,255,255,0.35)', fontSize: 10 }}>
                  No invited participants yet.
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {roomParticipants.map((participant, index) => {
                  const participantName = participant?.name || participant?.fullName || participant?.username || 'Participant'
                  const initials = participantName.split(' ').map((part) => part.charAt(0)).join('').slice(0, 2).toUpperCase()
                  const participantIsHost =
                    participant?.isHost === true ||
                    (participant?.id && activeRoom.hostParticipantId && String(participant.id) === String(activeRoom.hostParticipantId)) ||
                    (participant?.id && activeRoom.hostId && String(participant.id) === String(activeRoom.hostId)) ||
                    (participant?.email && activeRoom.hostEmail && participant.email.toLowerCase() === activeRoom.hostEmail.toLowerCase()) ||
                    (participantName && activeRoom.host && participantName.toLowerCase() === String(activeRoom.host).toLowerCase())

                  return (
                    <div key={participant?.id || participant?.email || `${participantName}-${index}`} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 10px', borderRadius: 9, background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.04)' }}>
                      <div style={{ width: 30, height: 30, flexShrink: 0, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(124,58,237,0.12)', color: '#c4b5fd', fontSize: 9, fontWeight: 700 }}>
                        {initials}
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <p style={{ margin: 0, color: '#fff', fontSize: 10, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {participantName}
                        </p>
                        <p style={{ margin: '3px 0 0', color: participantIsHost ? '#60a5fa' : '#4ade80', fontSize: 8 }}>
                          {participantIsHost ? 'Host' : 'Member'}
                        </p>
                      </div>
                      <CheckCircle2 size={12} style={{ color: participantIsHost ? '#60a5fa' : '#4ade80' }} />
                      {isHost(activeRoom) && !participantIsHost && (
                        <button type="button" onClick={() => removeRoomMember(participant)} title={`Remove ${participantName}`} aria-label={`Remove ${participantName}`} style={{ border: 'none', background: 'transparent', color: '#f87171', cursor: 'pointer', fontSize: 15, lineHeight: 1, padding: 2 }}>
                          x
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
