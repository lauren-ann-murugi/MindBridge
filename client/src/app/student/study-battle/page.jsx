
// 'use client'

// import { useEffect, useRef, useState } from 'react'
// import { Search, X } from 'lucide-react'
// import Sidebar from '@/components/common/Sidebar'
// import Topbar from '@/components/common/Topbar'
// import QuestionCard from '@/components/battle/QuestionCard'

// const waitingBattleSounds = [
//   '/sounds/waitingbattleColdinthewinter.mp3',
//   '/sounds/waitingbattleDidItellyouthatimissu.mp3',
//   '/sounds/waitingbattleEthereal.mp3',
//   '/sounds/waitingbattleFlaws.mp3',
//   '/sounds/waitingbattleGoinghome.mp3',
//   '/sounds/waitingbattleHerewithme.mp3',
//   '/sounds/waitingbattleLifeambiencepeace.mp3',
//   '/sounds/waitingbattleMoogcity.mp3',
//   '/sounds/waitingbattleOneheart.mp3',
//   '/sounds/waitingbattleSparkydeathcap.mp3',
//   '/sounds/waitingbattleYou.mp3',
// ]

// export default function StudyBattle() {
//   /* =========================================================
//      STATE
//   ========================================================= */

//   const [showCreateForm, setShowCreateForm] = useState(false)
//   const [selectedBattle, setSelectedBattle] = useState(null)
//   const [activeTab, setActiveTab] = useState('all')
//   const [searchTerm, setSearchTerm] = useState('')

//   const [formData, setFormData] = useState({
//     battleName: '',
//     course: '',
//     capacity: 10,
//     timePerQuestion: 30,
//     numberOfQuestions: 10,
//     numberOfQuizzes: 1,
//     hostRole: 'Host & Player',
//   })

//   /* =========================================================
//      SAMPLE BATTLES
//   ========================================================= */

//   const [battles, setBattles] = useState([
//     {
//       id: 1,
//       battleName: 'Friday Night Physics',
//       course: 'Quantum Physics',
//       host: 'Alex Thorne',
//       capacity: 10,
//       players: 7,
//       timePerQuestion: 30,
//       numberOfQuestions: 20,
//       numberOfQuizzes: 2,
//       hostRole: 'Host & Player',
//       status: 'ongoing',
//       battleCode: 'QPHY-4821',
//     },
//     {
//       id: 2,
//       battleName: 'Database Masters',
//       course: 'Database Systems',
//       host: 'Sarah Jenkins',
//       capacity: 15,
//       players: 11,
//       timePerQuestion: 45,
//       numberOfQuestions: 25,
//       numberOfQuizzes: 3,
//       hostRole: 'Host',
//       status: 'ongoing',
//       battleCode: 'DBMS-2934',
//     },
//     {
//       id: 3,
//       battleName: 'Networking Challenge',
//       course: 'Computer Networks',
//       host: 'Leo Valenti',
//       capacity: 12,
//       players: 8,
//       timePerQuestion: 30,
//       numberOfQuestions: 20,
//       numberOfQuizzes: 2,
//       hostRole: 'Moderator',
//       status: 'ongoing',
//       battleCode: 'NET-7612',
//     },
//     {
//       id: 4,
//       battleName: 'Software Engineering Arena',
//       course: 'Software Engineering',
//       host: 'Maria Ross',
//       capacity: 20,
//       players: 4,
//       timePerQuestion: 60,
//       numberOfQuestions: 30,
//       numberOfQuizzes: 3,
//       hostRole: 'Host & Player',
//       status: 'waiting',
//       battleCode: 'SE-8492',
//     },
//     {
//       id: 5,
//       battleName: 'AI Fundamentals Battle',
//       course: 'Artificial Intelligence',
//       host: 'Keiji Satou',
//       capacity: 10,
//       players: 7,
//       timePerQuestion: 30,
//       numberOfQuestions: 20,
//       numberOfQuizzes: 2,
//       hostRole: 'Host',
//       status: 'waiting',
//       battleCode: 'QPHY-4821',
//     },
//     {
//       id: 6,
//       battleName: 'Cybersecurity Showdown',
//       course: 'Cybersecurity',
//       host: 'David Kim',
//       capacity: 15,
//       players: 1,
//       timePerQuestion: 30,
//       numberOfQuestions: 20,
//       numberOfQuizzes: 2,
//       hostRole: 'Host & Player',
//       status: 'waiting',
//       battleCode: 'CYBER-1192',
//     },
//   ])

//   /* =========================================================
//      FORM HANDLERS
//   ========================================================= */

//   const handleChange = (e) => {
//     const { name, value } = e.target

//     setFormData((prev) => ({
//       ...prev,
//       ...(name === 'hostRole' && value === 'You Only'
//         ? { capacity: 1 }
//         : {}),
//       [name]: value,
//     }))
//   }

//   const handleCreateBattle = (e) => {
//     e.preventDefault()

//     const newBattle = {
//       id: Date.now(),
//       battleName: formData.battleName,
//       course: formData.course,
//       host: 'You',
//       capacity: Number(formData.capacity),
//       players: 1,
//       timePerQuestion: Number(formData.timePerQuestion),
//       numberOfQuestions: Number(formData.numberOfQuestions),
//       numberOfQuizzes: Number(formData.numberOfQuizzes),
//       hostRole: formData.hostRole,
//       status: 'waiting',
//       battleCode: `${formData.course
//         .substring(0, 4)
//         .toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
//     }

//     setBattles((prev) => [newBattle, ...prev])

//     setFormData({
//       battleName: '',
//       course: '',
//       capacity: 10,
//       timePerQuestion: 30,
//       numberOfQuestions: 10,
//       numberOfQuizzes: 1,
//       hostRole: 'Host & Player',
//     })

//     setShowCreateForm(false)
//   }

//   /* =========================================================
//      JOIN BATTLE
//   ========================================================= */

//   const handleJoinBattle = (battle) => {
//     if (battle.status === 'ongoing') {
//       alert('This Study Battle is already live. New participants cannot join now.')
//       return
//     }

//     setSelectedBattle(battle)
//   }

//   /* =========================================================
//      WAITING ROOM
//   ========================================================= */

//   if (selectedBattle) {
//     return (
//       <WaitingRoom
//         battle={selectedBattle}
//         onBack={() => setSelectedBattle(null)}
//       />
//     )
//   }

//   /* =========================================================
//      FILTER BATTLES
//   ========================================================= */

//   const ongoingBattles = battles.filter(
//     (battle) => battle.status === 'ongoing'
//   )

//   const waitingBattles = battles.filter(
//     (battle) => battle.status === 'waiting'
//   )

//   const myBattles = battles.filter(
//     (battle) => battle.host === 'You'
//   )

//   const searchedBattles = battles.filter((battle) => {
//     const query = searchTerm.trim().toLowerCase()

//     if (!query) return true

//     return [battle.battleName, battle.battleCode].some((value) =>
//       value.toLowerCase().includes(query)
//     )
//   })

//   const displayedBattles =
//     activeTab === 'ongoing'
//       ? searchedBattles.filter((battle) => battle.status === 'ongoing')
//       : activeTab === 'waiting'
//         ? searchedBattles.filter((battle) => battle.status === 'waiting')
//         : activeTab === 'mine'
//           ? searchedBattles.filter((battle) => battle.host === 'You')
//           : searchedBattles

//   /* =========================================================
//      MAIN PAGE
//   ========================================================= */

//   return (
//     <div
//       style={{
//         display: 'flex',
//         minHeight: '100vh',
//         background: '#09090b',
//         color: '#fff',
//         fontFamily: "'Inter', sans-serif",
//       }}
//     >
//       {/* SIDEBAR */}
//       <Sidebar />

//       {/* MAIN CONTENT */}
//       <div
//         style={{
//           flex: 1,
//           minWidth: 0,
//         }}
//       >
//         {/* TOPBAR */}
//         <Topbar sidebarWidth={240} />

//         {/* PAGE */}
//         <main
//           style={{
//             padding: '34px 40px 50px',
//           }}
//         >
//           {/* =====================================================
//               PAGE HEADER
//           ===================================================== */}

//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'flex-end',
//               gap: 20,
//               marginBottom: 25,
//             }}
//           >
//             <div>
//               <span
//                 style={{
//                   display: 'inline-block',
//                   fontSize: 9,
//                   fontWeight: 700,
//                   color: 'rgba(255,255,255,0.35)',
//                   letterSpacing: '0.12em',
//                   marginBottom: 8,
//                 }}
//               >
//                 COMPETITIVE LEARNING
//               </span>

//               <h1
//                 style={{
//                   margin: 0,
//                   fontSize: 38,
//                   fontWeight: 400,
//                   fontFamily: "'Cormorant Garamond', serif",
//                 }}
//               >
//                 Study Battle
//               </h1>

//               <p
//                 style={{
//                   margin: '8px 0 0',
//                   fontSize: 12,
//                   color: 'rgba(255,255,255,0.4)',
//                   maxWidth: 520,
//                   lineHeight: 1.6,
//                 }}
//               >
//                 Challenge other learners, test your knowledge and compete
//                 in real-time study battles.
//               </p>
//             </div>

//             <div
//               style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'flex-end',
//                 gap: 12,
//               }}
//             >
//               {/* CREATE BUTTON */}
//               <button
//                 onClick={() => setShowCreateForm(true)}
//                 style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: 8,
//                   background: '#fff',
//                   color: '#000',
//                   border: 'none',
//                   borderRadius: 9,
//                   padding: '12px 18px',
//                   fontSize: 12,
//                   fontWeight: 700,
//                   cursor: 'pointer',
//                   whiteSpace: 'nowrap',
//                 }}
//               >
//                 <span style={{ fontSize: 17 }}>+</span>
//                 Create New Battle
//               </button>

//               {/* SEARCH */}
//               <form
//                 className="battle-search-form"
//                 onSubmit={(event) => event.preventDefault()}
//               >
//                 <span className="battle-search-fancy-bg" />
//                 <label htmlFor="study-battle-search">
//                   <Search className="battle-search-icon" aria-hidden="true" />
//                   <input
//                     id="study-battle-search"
//                     className="battle-search-input"
//                     type="search"
//                     value={searchTerm}
//                     onChange={(event) => setSearchTerm(event.target.value)}
//                     placeholder="Search by battle name or code"
//                     aria-label="Search Study Battles by name or battle code"
//                   />
//                   <button
//                     className="battle-search-close"
//                     type="button"
//                     onClick={() => setSearchTerm('')}
//                     aria-label="Clear Study Battle search"
//                   >
//                     <X size={14} aria-hidden="true" />
//                   </button>
//                 </label>
//               </form>
//             </div>
//           </div>

//           {/* =====================================================
//               BATTLE NAVIGATION
//           ===================================================== */}

//           <div
//             style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: 4,
//               marginBottom: 30,
//               padding: 4,
//               background: '#000',
//               border: '1px solid rgba(255,255,255,0.12)',
//               borderRadius: 999,
//               boxShadow:
//                 'inset 0 1px 2px rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.4)',
//               width: 'fit-content',
//               maxWidth: '100%',
//               overflowX: 'auto',
//               scrollbarWidth: 'none',
//             }}
//           >
//             <BattleTab
//               label="All Battles"
//               count={battles.length}
//               active={activeTab === 'all'}
//               onClick={() => setActiveTab('all')}
//             />

//             <BattleTab
//               label="Ongoing"
//               count={ongoingBattles.length}
//               active={activeTab === 'ongoing'}
//               onClick={() => setActiveTab('ongoing')}
//               live
//             />

//             <BattleTab
//               label="Waiting"
//               count={waitingBattles.length}
//               active={activeTab === 'waiting'}
//               onClick={() => setActiveTab('waiting')}
//             />

//             <BattleTab
//               label="My Battles"
//               count={myBattles.length}
//               active={activeTab === 'mine'}
//               onClick={() => setActiveTab('mine')}
//             />
//           </div>

//           {/* =====================================================
//               FILTERED BATTLES
//           ===================================================== */}

//           <section>
//             <SectionHeader
//               title={
//                 activeTab === 'ongoing'
//                   ? 'Ongoing Battles'
//                   : activeTab === 'waiting'
//                     ? 'Waiting for Players'
//                     : activeTab === 'mine'
//                       ? 'My Battles'
//                       : 'All Battles'
//               }
//               subtitle={
//                 activeTab === 'ongoing'
//                   ? 'Jump into a battle that is already in progress.'
//                   : activeTab === 'waiting'
//                     ? 'Join a battle before it starts.'
//                     : activeTab === 'mine'
//                       ? 'Battles created by you.'
//                       : 'Browse all available Study Battles.'
//               }
//               count={displayedBattles.length}
//               live={activeTab === 'ongoing'}
//             />

//             {displayedBattles.length > 0 ? (
//               <div
//                 style={{
//                   display: 'grid',
//                   gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
//                   gap: 16,
//                   justifyContent: 'start',
//                 }}
//               >
//                 {displayedBattles.map((battle) => (
//                   <BattleCard
//                     key={battle.id}
//                     battle={battle}
//                     onJoin={handleJoinBattle}
//                   />
//                 ))}
//               </div>
//             ) : (
//               <EmptyBattleState
//                 title={
//                   activeTab === 'ongoing'
//                     ? 'No ongoing battles'
//                     : activeTab === 'waiting'
//                       ? 'No battles waiting for players'
//                       : activeTab === 'mine'
//                         ? 'No battles created yet'
//                         : 'No battles available'
//                 }
//                 description={
//                   activeTab === 'ongoing'
//                     ? 'There are currently no battles in progress.'
//                     : activeTab === 'waiting'
//                       ? 'There are currently no battles open for players.'
//                       : activeTab === 'mine'
//                         ? 'Create a Study Battle and invite your classmates.'
//                         : 'Create the first Study Battle and invite your classmates.'
//                 }
//               />
//             )}
//           </section>


//         </main>
//       </div>

//       {/* =========================================================
//           CREATE BATTLE MODAL
//       ========================================================= */}

//       {showCreateForm && (
//         <CreateBattleModal
//           formData={formData}
//           onChange={handleChange}
//           onClose={() => setShowCreateForm(false)}
//           onSubmit={handleCreateBattle}
//         />
//       )}
//     </div>
//   )
// }

// /* =============================================================
//    BATTLE TAB
// ============================================================= */

// function BattleTab({
//   label,
//   count,
//   active,
//   onClick,
//   live,
// }) {
//   return (
//     <button
//       onClick={onClick}
//       style={{
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         gap: 8,
//         border: active
//           ? '1px solid rgba(255,255,255,0.12)'
//           : '1px solid transparent',
//         borderRadius: 999,
//         padding: '12px 26px',
//         background: active
//           ? 'linear-gradient(180deg, #242424 0%, #1a1a1a 100%)'
//           : 'transparent',
//         color: active
//           ? '#fff'
//           : '#777',
//         fontSize: 15,
//         fontWeight: active ? 500 : 400,
//         cursor: 'pointer',
//         whiteSpace: 'nowrap',
//         boxShadow: active
//           ? 'inset 0 1px 1px rgba(255,255,255,0.08), 0 1px 3px rgba(0,0,0,0.5)'
//           : 'none',
//         transition: 'all 0.2s ease',
//       }}
//     >
//       {live && (
//         <span
//           style={{
//             width: 6,
//             height: 6,
//             borderRadius: '50%',
//             background: '#ef4444',
//             boxShadow: '0 0 6px rgba(239,68,68,0.6)',
//           }}
//         />
//       )}

//       <span>{label}</span>

//       <span
//         style={{
//           color: active ? '#aaa' : '#555',
//           fontSize: 13,
//           fontWeight: 500,
//         }}
//       >
//         {count}
//       </span>
//     </button>
//   )
// }


// /* =============================================================
//    SECTION HEADER
// ============================================================= */

// function SectionHeader({ title, subtitle, count, live }) {
//   return (
//     <div
//       style={{
//         display: 'flex',
//         justifyContent: 'space-between',
//         alignItems: 'flex-end',
//         marginBottom: 10,
//       }}
//     >
//       <div>
//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: 9,
//           }}
//         >
//           {live && (
//             <span
//               style={{
//                 width: 6,
//                 height: 6,
//                 borderRadius: '50%',
//                 background: '#f87171',
//                 display: 'inline-block',
//               }}
//             />
//           )}

//           <h2
//             style={{
//               margin: 0,
//               fontSize: 17,
//               fontWeight: 500,
//             }}
//           >
//             {title}
//           </h2>
//         </div>

//         <p
//           style={{
//             margin: '5px 0 0',
//             fontSize: 10,
//             color: 'rgba(255,255,255,0.3)',
//           }}
//         >
//           {subtitle}
//         </p>
//       </div>

//       <span
//         style={{
//           fontSize: 10,
//           fontFamily: 'monospace',
//           color: 'rgba(255,255,255,0.3)',
//         }}
//       >
//         {String(count).padStart(2, '0')} BATTLES
//       </span>
//     </div>
//   )
// }

// /* =============================================================
//    BATTLE CARD
// ============================================================= */

// function BattleCard({ battle, onJoin }) {
//   const isOngoing = battle.status === 'ongoing'

//   const progress =
//     battle.capacity > 0
//       ? (battle.players / battle.capacity) * 100
//       : 0

//   return (
//     <div
//       style={{
//         width: '100%',
//         aspectRatio: '0.82 / 1',
//         display: 'flex',
//         flexDirection: 'column',
//         background: '#111113',
//         border: '1px solid rgba(255,255,255,0.10)',
//         borderRadius: 22,
//         overflow: 'hidden',
//         boxShadow:
//           '0 8px 30px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.025)',
//       }}
//     >
//       {/* HEADER */}
//       <div
//         style={{
//           padding: '20px 22px 18px',
//           borderBottom: '1px solid rgba(255,255,255,0.07)',
//           flex: '0 0 30%',
//           minHeight: 0,
//         }}
//       >
//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             gap: 10,
//           }}
//         >
//           <span
//             style={{
//               display: 'inline-flex',
//               alignItems: 'center',
//               gap: 7,
//               padding: '8px 13px',
//               borderRadius: 999,
//               background: isOngoing
//                 ? 'rgba(248,113,113,0.08)'
//                 : 'rgba(234,179,8,0.10)',
//               border: isOngoing
//                 ? '1px solid rgba(248,113,113,0.24)'
//                 : '1px solid rgba(234,179,8,0.32)',
//               color: isOngoing ? '#ff8585' : '#f7d15a',
//               fontSize: 12,
//               fontWeight: 700,
//               letterSpacing: '0.02em',
//               whiteSpace: 'nowrap',
//             }}
//           >
//             <span
//               style={{
//                 width: 6,
//                 height: 6,
//                 borderRadius: '50%',
//                 background: isOngoing ? '#ff8585' : '#f7d15a',
//                 boxShadow: isOngoing
//                   ? '0 0 7px rgba(255,133,133,0.45)'
//                   : '0 0 7px rgba(247,209,90,0.35)',
//                 flexShrink: 0,
//               }}
//             />
//             {isOngoing ? 'LIVE NOW' : 'WAITING'}
//           </span>

//           <span
//             style={{
//               fontSize: 10,
//               fontFamily: 'monospace',
//               color: 'rgba(255,255,255,0.30)',
//               whiteSpace: 'nowrap',
//             }}
//           >
//             {battle.battleCode}
//           </span>
//         </div>

//         <h3
//           style={{
//             margin: '17px 0 7px',
//             fontSize: 20,
//             lineHeight: 1.2,
//             fontWeight: 500,
//             color: '#f5f5f5',
//             fontFamily: "'Cormorant Garamond', Georgia, serif",
//             letterSpacing: '-0.025em',
//             whiteSpace: 'normal',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis',
//             display: '-webkit-box',
//             WebkitLineClamp: 2,
//             WebkitBoxOrient: 'vertical',
//           }}
//         >
//           {battle.battleName}
//         </h3>

//         <div
//           style={{
//             fontSize: 12,
//             lineHeight: 1.3,
//             color: 'rgba(255,255,255,0.38)',
//             whiteSpace: 'nowrap',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis',
//           }}
//         >
//           {battle.course}
//         </div>
//       </div>

//       {/* HOST + PLAYERS */}
//       <div
//         style={{
//           padding: '17px 22px 18px',
//           borderBottom: '1px solid rgba(255,255,255,0.07)',
//           flex: '0 0 25%',
//           minHeight: 0,
//           display: 'flex',
//           flexDirection: 'column',
//           justifyContent: 'center',
//         }}
//       >
//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             gap: 13,
//             marginBottom: 15,
//           }}
//         >
//           <div
//             style={{
//               width: 44,
//               height: 44,
//               borderRadius: '50%',
//               background: '#232326',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               fontSize: 14,
//               fontWeight: 700,
//               color: '#f2f2f2',
//               flexShrink: 0,
//             }}
//           >
//             {battle.host
//               .split(' ')
//               .map((word) => word[0])
//               .join('')
//               .substring(0, 2)}
//           </div>

//           <div style={{ minWidth: 0 }}>
//             <div
//               style={{
//                 fontSize: 14,
//                 lineHeight: 1.2,
//                 color: 'rgba(255,255,255,0.76)',
//                 marginBottom: 3,
//                 whiteSpace: 'nowrap',
//                 overflow: 'hidden',
//                 textOverflow: 'ellipsis',
//               }}
//             >
//               {battle.host}
//             </div>

//             <div
//               style={{
//                 fontSize: 11,
//                 color: 'rgba(255,255,255,0.30)',
//               }}
//             >
//               {battle.hostRole}
//             </div>
//           </div>
//         </div>

//         <div
//           style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'space-between',
//             marginBottom: 9,
//           }}
//         >
//           <span
//             style={{
//               fontSize: 10,
//               color: 'rgba(255,255,255,0.38)',
//             }}
//           >
//             PLAYERS
//           </span>

//           <span
//             style={{
//               fontSize: 13,
//               fontFamily: 'monospace',
//               color: 'rgba(255,255,255,0.48)',
//             }}
//           >
//             {battle.players}/{battle.capacity}
//           </span>
//         </div>

//         <div
//           style={{
//             width: '100%',
//             height: 6,
//             borderRadius: 999,
//             background: 'rgba(255,255,255,0.07)',
//             overflow: 'hidden',
//           }}
//         >
//           <div
//             style={{
//               width: `${Math.min(progress, 100)}%`,
//               height: '100%',
//               borderRadius: 999,
//               background: '#ff7272',
//               boxShadow: '0 0 8px rgba(255,114,114,0.16)',
//             }}
//           />
//         </div>
//       </div>

//       {/* DETAILS */}
//       <div
//         style={{
//           display: 'grid',
//           gridTemplateColumns: '1fr 1fr',
//           background: 'rgba(255,255,255,0.018)',
//           borderBottom: '1px solid rgba(255,255,255,0.07)',
//           flex: '0 0 27%',
//           minHeight: 0,
//         }}
//       >
//         <LargeDetail
//           label="TIME / QUESTION"
//           value={`${battle.timePerQuestion}s`}
//         />
//         <LargeDetail
//           label="QUESTIONS"
//           value={battle.numberOfQuestions}
//         />
//         <LargeDetail
//           label="QUIZZES"
//           value={battle.numberOfQuizzes}
//         />
//         <LargeDetail
//           label="CAPACITY"
//           value={battle.capacity}
//         />
//       </div>

//       {/* JOIN */}
//       <div
//         style={{
//           padding: '14px 22px 18px',
//           flex: '1 1 auto',
//           minHeight: 0,
//           display: 'flex',
//           alignItems: 'center',
//         }}
//       >
//         <button
//           onClick={() => onJoin(battle)}
//           style={{
//             width: '100%',
//             height: 48,
//             border: 'none',
//             background: '#fff',
//             color: '#080808',
//             borderRadius: 12,
//             padding: '11px 16px',
//             fontSize: 15,
//             fontWeight: 700,
//             cursor: 'pointer',
//             boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
//           }}
//         >
//           Join Battle
//         </button>
//       </div>
//     </div>
//   )
// }

// /* =============================================================
//    LARGE DETAIL
// ============================================================= */

// function LargeDetail({ label, value }) {
//   return (
//     <div
//       style={{
//         minHeight: 0,
//         padding: '15px 18px',
//         borderRight: '1px solid rgba(255,255,255,0.035)',
//         borderBottom: '1px solid rgba(255,255,255,0.035)',
//       }}
//     >
//       <div
//         style={{
//           fontSize: 9,
//           lineHeight: 1.2,
//           color: 'rgba(255,255,255,0.28)',
//           marginBottom: 7,
//           letterSpacing: '0.02em',
//         }}
//       >
//         {label}
//       </div>

//       <div
//         style={{
//           fontSize: 13,
//           lineHeight: 1.2,
//           color: 'rgba(255,255,255,0.72)',
//           fontFamily: 'monospace',
//         }}
//       >
//         {value}
//       </div>
//     </div>
//   )
// }

// /* =============================================================
//    SMALL DETAIL
// ============================================================= */

// function SmallDetail({ label, value }) {
//   return (
//     <div
//       style={{
//         padding: '11px 13px',
//       }}
//     >
//       <div
//         style={{
//           fontSize: 7,
//           color: 'rgba(255,255,255,0.25)',
//           letterSpacing: '0.05em',
//           marginBottom: 4,
//         }}
//       >
//         {label}
//       </div>

//       <div
//         style={{
//           fontSize: 11,
//           color: 'rgba(255,255,255,0.65)',
//           fontFamily: 'monospace',
//         }}
//       >
//         {value}
//       </div>
//     </div>
//   )
// }

// /* =============================================================
//    EMPTY BATTLE STATE
// ============================================================= */

// function EmptyBattleState({ title, description }) {
//   return (
//     <div
//       style={{
//         padding: 70,
//         textAlign: 'center',
//         background: '#111114',
//         borderRadius: 16,
//         border: '1px solid rgba(255,255,255,0.05)',
//       }}
//     >
//       <div
//         style={{
//           fontSize: 35,
//           marginBottom: 15,
//           opacity: 0.4,
//         }}
//       >
//         ⚔
//       </div>

//       <h3
//         style={{
//           margin: '0 0 8px',
//           fontFamily: "'Cormorant Garamond', serif",
//           fontSize: 24,
//           fontWeight: 400,
//         }}
//       >
//         {title}
//       </h3>

//       <p
//         style={{
//           margin: 0,
//           color: 'rgba(255,255,255,0.35)',
//           fontSize: 12,
//         }}
//       >
//         {description}
//       </p>
//     </div>
//   )
// }

// /* =============================================================
//    CREATE BATTLE MODAL
// ============================================================= */

// function CreateBattleModal({
//   formData,
//   onChange,
//   onClose,
//   onSubmit,
// }) {
//   return (
//     <div
//       style={{
//         position: 'fixed',
//         inset: 0,
//         zIndex: 1000,
//         background: 'rgba(0,0,0,0.78)',
//         backdropFilter: 'blur(8px)',
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         padding: 20,
//       }}
//     >
//       <div
//         style={{
//           width: '100%',
//           maxWidth: 650,
//           maxHeight: '92vh',
//           overflowY: 'auto',
//           background: '#111114',
//           border: '1px solid rgba(255,255,255,0.08)',
//           borderRadius: 17,
//           padding: 30,
//           boxShadow: '0 30px 100px rgba(0,0,0,0.55)',
//         }}
//       >
//         {/* HEADER */}
//         <div
//           style={{
//             display: 'flex',
//             justifyContent: 'space-between',
//             alignItems: 'flex-start',
//             marginBottom: 28,
//           }}
//         >
//           <div>
//             <span
//               style={{
//                 fontSize: 8,
//                 fontWeight: 700,
//                 color: 'rgba(255,255,255,0.3)',
//                 letterSpacing: '0.1em',
//               }}
//             >
//               CREATE COMPETITION
//             </span>

//             <h2
//               style={{
//                 margin: '6px 0 0',
//                 fontSize: 31,
//                 fontWeight: 400,
//                 fontFamily: "'Cormorant Garamond', serif",
//               }}
//             >
//               Start a New Study Battle
//             </h2>

//             <p
//               style={{
//                 margin: '6px 0 0',
//                 fontSize: 11,
//                 color: 'rgba(255,255,255,0.35)',
//               }}
//             >
//               Configure your battle and invite other learners.
//             </p>
//           </div>

//           <button
//             onClick={onClose}
//             style={{
//               width: 31,
//               height: 31,
//               borderRadius: 7,
//               background: 'rgba(255,255,255,0.03)',
//               border: '1px solid rgba(255,255,255,0.07)',
//               color: 'rgba(255,255,255,0.6)',
//               fontSize: 18,
//               cursor: 'pointer',
//             }}
//           >
//             ×
//           </button>
//         </div>

//         {/* FORM */}
//         <form onSubmit={onSubmit}>
//           {/* BATTLE NAME */}
//           <FormField label="STUDY BATTLE NAME">
//             <input
//               type="text"
//               name="battleName"
//               value={formData.battleName}
//               onChange={onChange}
//               placeholder="e.g. Friday Night Physics Battle"
//               required
//               style={inputStyle}
//             />
//           </FormField>

//           {/* COURSE */}
//           <FormField label="COURSE">
//             <select
//               name="course"
//               value={formData.course}
//               onChange={onChange}
//               required
//               style={inputStyle}
//             >
//               <option value="">Choose a course</option>
//               <option value="Quantum Physics">
//                 Quantum Physics
//               </option>
//               <option value="Data Structures">
//                 Data Structures
//               </option>
//               <option value="Database Systems">
//                 Database Systems
//               </option>
//               <option value="Computer Networks">
//                 Computer Networks
//               </option>
//               <option value="Software Engineering">
//                 Software Engineering
//               </option>
//               <option value="Artificial Intelligence">
//                 Artificial Intelligence
//               </option>
//               <option value="Cybersecurity">
//                 Cybersecurity
//               </option>
//               <option value="Web Development">
//                 Web Development
//               </option>
//               <option value="Information Systems">
//                 Information Systems
//               </option>
//             </select>
//           </FormField>

//           {/* CAPACITY + TIME */}
//           <div
//             style={{
//               display: 'grid',
//               gridTemplateColumns: '1fr 1fr',
//               gap: 15,
//             }}
//           >
//             <FormField label="NUMBER OF PARTICIPANTS">
//               <input
//                 type="number"
//                 name="capacity"
//                 min={formData.hostRole === 'You Only' ? 1 : 2}
//                 max="100"
//                 value={formData.capacity}
//                 onChange={onChange}
//                 disabled={formData.hostRole === 'You Only'}
//                 required
//                 style={inputStyle}
//               />
//             </FormField>

//             <FormField label="TIME PER QUESTION">
//               <select
//                 name="timePerQuestion"
//                 value={formData.timePerQuestion}
//                 onChange={onChange}
//                 style={inputStyle}
//               >
//                 <option value="10">10 seconds</option>
//                 <option value="20">20 seconds</option>
//                 <option value="30">30 seconds</option>
//                 <option value="45">45 seconds</option>
//                 <option value="60">60 seconds</option>
//                 <option value="90">90 seconds</option>
//                 <option value="120">2 minutes</option>
//               </select>
//             </FormField>
//           </div>

//           {/* QUESTIONS + QUIZZES */}
//           <div
//             style={{
//               display: 'grid',
//               gridTemplateColumns: '1fr 1fr',
//               gap: 15,
//             }}
//           >
//             <FormField label="NUMBER OF QUESTIONS TO GENERATE">
//               <input
//                 type="number"
//                 name="numberOfQuestions"
//                 min="1"
//                 max="100"
//                 value={formData.numberOfQuestions}
//                 onChange={onChange}
//                 required
//                 style={inputStyle}
//               />
//             </FormField>

//             <FormField label="NUMBER OF QUIZZES TO GENERATE">
//               <input
//                 type="number"
//                 name="numberOfQuizzes"
//                 min="1"
//                 max="20"
//                 value={formData.numberOfQuizzes}
//                 onChange={onChange}
//                 required
//                 style={inputStyle}
//               />
//             </FormField>
//           </div>

//           {/* HOST ROLE */}
//           <FormField label="HOST ROLE">
//             <select
//               name="hostRole"
//               value={formData.hostRole}
//               onChange={onChange}
//               style={inputStyle}
//             >
//               <option value="Host & Player">Host & Player</option>
//               <option value="You Only">You Only</option>
//             </select>
//           </FormField>

//           {/* SUMMARY */}
//           <div
//             style={{
//               marginTop: 20,
//               padding: 16,
//               background: 'rgba(255,255,255,0.025)',
//               border: '1px solid rgba(255,255,255,0.05)',
//               borderRadius: 10,
//             }}
//           >
//             <div
//               style={{
//                 fontSize: 8,
//                 fontWeight: 700,
//                 color: 'rgba(255,255,255,0.25)',
//                 letterSpacing: '0.08em',
//                 marginBottom: 13,
//               }}
//             >
//               BATTLE PREVIEW
//             </div>

//             <div
//               style={{
//                 display: 'grid',
//                 gridTemplateColumns: 'repeat(4, 1fr)',
//                 gap: 12,
//               }}
//             >
//               <SummaryItem
//                 label="PLAYERS"
//                 value={formData.capacity}
//               />

//               <SummaryItem
//                 label="QUESTIONS"
//                 value={formData.numberOfQuestions}
//               />

//               <SummaryItem
//                 label="QUIZZES"
//                 value={formData.numberOfQuizzes}
//               />

//               <SummaryItem
//                 label="TIME / Q"
//                 value={`${formData.timePerQuestion}s`}
//               />
//             </div>
//           </div>

//           {/* ACTIONS */}
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'flex-end',
//               gap: 10,
//               marginTop: 25,
//             }}
//           >
//             <button
//               type="button"
//               onClick={onClose}
//               style={{
//                 background: 'transparent',
//                 color: 'rgba(255,255,255,0.5)',
//                 border: '1px solid rgba(255,255,255,0.08)',
//                 borderRadius: 8,
//                 padding: '11px 19px',
//                 fontSize: 11,
//                 cursor: 'pointer',
//               }}
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               style={{
//                 background: '#fff',
//                 color: '#000',
//                 border: 'none',
//                 borderRadius: 8,
//                 padding: '11px 22px',
//                 fontSize: 11,
//                 fontWeight: 700,
//                 cursor: 'pointer',
//               }}
//             >
//               Create Study Battle
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   )
// }

// /* =============================================================
//    FORM FIELD
// ============================================================= */

// function FormField({ label, children }) {
//   return (
//     <div style={{ marginBottom: 17 }}>
//       <label
//         style={{
//           display: 'block',
//           fontSize: 8,
//           fontWeight: 700,
//           color: 'rgba(255,255,255,0.32)',
//           letterSpacing: '0.08em',
//           marginBottom: 4,
//         }}
//       >
//         {label}
//       </label>

//       {children}
//     </div>
//   )
// }

// /* =============================================================
//    SUMMARY ITEM
// ============================================================= */

// function SummaryItem({ label, value }) {
//   return (
//     <div>
//       <div
//         style={{
//           color: 'rgba(255,255,255,0.25)',
//           marginBottom: 4,
//         }}
//       >
//         {label}
//       </div>

//       <div
//         style={{
//           fontSize: 11,
//           fontFamily: 'monospace',
//           color: 'rgba(255,255,255,0.75)',
//         }}
//       >
//         {value}
//       </div>
//     </div>
//   )
// }

// /* =============================================================
//    WAITING ROOM
// ============================================================= */

// function WaitingRoom({ battle, onBack }) {
//   const waitingSoundRef = useRef(null)
//   const [waitingSound] = useState(() =>
//     waitingBattleSounds[
//       Math.floor(Math.random() * waitingBattleSounds.length)
//     ]
//   )

//   const [players, setPlayers] = useState([
//     {
//       name: 'You',
//       role: battle.hostRole,
//       status: 'READY',
//       isHost: true,
//     },
//   ])

//   const [copied, setCopied] = useState(false)
//   const [launchPhase, setLaunchPhase] = useState('lobby')

//   useEffect(() => {
//     const audio = waitingSoundRef.current

//     if (!audio) return undefined

//     audio.volume = 0.25
//     audio.play().catch(() => {})

//     return () => {
//       audio.pause()
//       audio.currentTime = 0
//     }
//   }, [])

//   const handleCopyCode = async () => {
//     try {
//       await navigator.clipboard.writeText(battle.battleCode)
//       setCopied(true)

//       setTimeout(() => {
//         setCopied(false)
//       }, 2000)
//     } catch (error) {
//       console.log('Could not copy battle code')
//     }
//   }

//   const handleStartBattle = () => {
//     const waitingAudio = waitingSoundRef.current

//     if (waitingAudio) {
//       waitingAudio.pause()
//       waitingAudio.currentTime = 0
//     }

//     setLaunchPhase('countdown')
//   }

//   if (launchPhase !== 'lobby') {
//     return (
//       <BattleLaunch
//         battle={battle}
//         phase={launchPhase}
//         onCountdownComplete={() => setLaunchPhase('briefing')}
//         onBriefingComplete={() => setLaunchPhase('battle')}
//         onBack={onBack}
//       />
//     )
//   }

//   return (
//     <div
//       style={{
//         display: 'flex',
//         minHeight: '100vh',
//         background: '#09090b',
//         color: '#fff',
//         fontFamily: "'Inter', sans-serif",
//       }}
//     >
//       <Sidebar />

//       <audio
//         ref={waitingSoundRef}
//         src={waitingSound}
//         loop
//         preload="auto"
//       />

//       <div
//         style={{
//           flex: 1,
//           minWidth: 0,
//           width: '100%',
//         }}
//       >
//         <Topbar sidebarWidth={240} />

//         <main
//           style={{
//             padding: '12px 40px 50px 0',
//             maxWidth: 'none',
//             width: '100%',
//             margin: 0,
//             boxSizing: 'border-box',
//           }}
//         >
//           <div
//             className="waiting-room-layout"
//             style={{
//               display: 'grid',
//               gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.5fr)',
//               gap: 0,
//               alignItems: 'start',
//             }}
//           >
//             <div
//               style={{
//                 position: 'sticky',
//                 top: 35,
//                 height: 'calc(100vh - 85px)',
//                 minHeight: 520,
//                 overflow: 'hidden',
//                 borderRadius: 15,
//                 border: '1px solid rgba(255,255,255,0.08)',
//                 background: '#111114',
//               }}
//             >
//               <video
//                 src="/video/battlewaiting%20room.mp4"
//                 autoPlay
//                 loop
//                 muted
//                 playsInline
//                 style={{
//                   width: '100%',
//                   height: '100%',
//                   objectFit: 'cover',
//                   display: 'block',
//                 }}
//               />
//             </div>

//             <div>
//               {/* HEADER */}
//               <div
//                 style={{
//                   textAlign: 'center',
//                   marginBottom: 12,
//                 }}
//               >
//             <span
//               style={{
//                 fontSize: 8,
//                 color: '#86efac',
//                 fontWeight: 700,
//                 letterSpacing: '0.12em',
//               }}
//             >
//               STUDY BATTLE LOBBY
//             </span>

//             <h1
//               style={{
//                 margin: '8px 0 5px',
//                 fontSize: 40,
//                 fontWeight: 400,
//                 fontFamily: "'Cormorant Garamond', serif",
//               }}
//             >
//               {battle.battleName}
//             </h1>

//             <p
//               style={{
//                 margin: 0,
//                 color: 'rgba(255,255,255,0.35)',
//                 fontSize: 11,
//               }}
//             >
//               {battle.course}
//             </p>
//               </div>

//               {/* BACK */}
//               <button
//                 onClick={onBack}
//                 style={{
//                   border: 'none',
//                   background: 'transparent',
//                   color: 'rgba(255,255,255,0.4)',
//                   fontSize: 11,
//                   cursor: 'pointer',
//                   padding: 0,
//                   marginBottom: 18,
//                 }}
//               >
//                 ← Back to Study Battles
//               </button>

//               {/* CODE */}
//               <div
//             style={{
//               background: '#111114',
//               border: '1px solid rgba(255,255,255,0.06)',
//               borderRadius: 15,
//               padding: 25,
//               textAlign: 'center',
//               marginBottom: 20,
//             }}
//           >
//             <div
//               style={{
//                 fontSize: 8,
//                 color: 'rgba(255,255,255,0.25)',
//                 letterSpacing: '0.1em',
//                 marginBottom: 9,
//               }}
//             >
//               BATTLE CODE
//             </div>

//             <div
//               style={{
//                 fontSize: 30,
//                 fontFamily: 'monospace',
//                 letterSpacing: '0.15em',
//                 marginBottom: 12,
//               }}
//             >
//               {battle.battleCode}
//             </div>

//             <button
//               onClick={handleCopyCode}
//               style={{
//                 background: 'rgba(255,255,255,0.04)',
//                 color: 'rgba(255,255,255,0.6)',
//                 border: '1px solid rgba(255,255,255,0.07)',
//                 borderRadius: 7,
//                 padding: '8px 14px',
//                 fontSize: 9,
//                 cursor: 'pointer',
//               }}
//             >
//               {copied ? '✓ Code Copied' : 'Copy Battle Code'}
//             </button>
//               </div>

//               {/* TWO COLUMNS */}
//               <div
//             style={{
//               display: 'grid',
//               gridTemplateColumns: '1fr 340px',
//               gap: 20,
//             }}
//           >
//             {/* PLAYERS */}
//             <div
//               style={{
//                 background: '#111114',
//                 border: '1px solid rgba(255,255,255,0.06)',
//                 borderRadius: 15,
//                 padding: 24,
//               }}
//             >
//               <div
//                 style={{
//                   display: 'flex',
//                   justifyContent: 'space-between',
//                   marginBottom: 20,
//                 }}
//               >
//                 <div>
//                   <h3
//                     style={{
//                       margin: 0,
//                       fontSize: 14,
//                       fontWeight: 600,
//                     }}
//                   >
//                     Players
//                   </h3>

//                   <p
//                     style={{
//                       margin: '4px 0 0',
//                       fontSize: 9,
//                       color: 'rgba(255,255,255,0.3)',
//                     }}
//                   >
//                     Waiting for participants
//                   </p>
//                 </div>

//                 <span
//                   style={{
//                     fontFamily: 'monospace',
//                     fontSize: 11,
//                     color: 'rgba(255,255,255,0.4)',
//                   }}
//                 >
//                   {players.length}/{battle.capacity}
//                 </span>
//               </div>

//               {players.map((player, index) => (
//                 <div
//                   key={index}
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: 12,
//                     padding: 14,
//                     background: 'rgba(255,255,255,0.025)',
//                     border: '1px solid rgba(255,255,255,0.04)',
//                     borderRadius: 10,
//                     marginBottom: 9,
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: 37,
//                       height: 37,
//                       borderRadius: '50%',
//                       background: '#fff',
//                       color: '#000',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       fontSize: 10,
//                       fontWeight: 700,
//                     }}
//                   >
//                     YO
//                   </div>

//                   <div style={{ flex: 1 }}>
//                     <div
//                       style={{
//                         fontSize: 11,
//                         fontWeight: 600,
//                       }}
//                     >
//                       {player.name}
//                     </div>

//                     <div
//                       style={{
//                         marginTop: 3,
//                         fontSize: 8,
//                         color: '#86efac',
//                       }}
//                     >
//                       {player.role} • {player.status}
//                     </div>
//                   </div>

//                   {player.isHost && (
//                     <span
//                       style={{
//                         fontSize: 8,
//                         color: 'rgba(255,255,255,0.3)',
//                       }}
//                     >
//                       HOST
//                     </span>
//                   )}
//                 </div>
//               ))}

//               {/* EMPTY SLOTS */}
//               {Array.from({
//                 length: Math.min(
//                   battle.capacity - players.length,
//                   5
//                 ),
//               }).map((_, index) => (
//                 <div
//                   key={`empty-${index}`}
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     gap: 12,
//                     padding: 14,
//                     borderBottom:
//                       '1px solid rgba(255,255,255,0.025)',
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: 37,
//                       height: 37,
//                       borderRadius: '50%',
//                       border:
//                         '1px dashed rgba(255,255,255,0.1)',
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                       color: 'rgba(255,255,255,0.2)',
//                     }}
//                   >
//                     +
//                   </div>

//                   <span
//                     style={{
//                       fontSize: 9,
//                       color: 'rgba(255,255,255,0.2)',
//                     }}
//                   >
//                     Waiting for player...
//                   </span>
//                 </div>
//               ))}
//             </div>

//             {/* BATTLE SETTINGS */}
//             <div
//               style={{
//                 background: '#111114',
//                 border: '1px solid rgba(255,255,255,0.06)',
//                 borderRadius: 15,
//                 padding: 24,
//               }}
//             >
//               <h3
//                 style={{
//                   margin: '0 0 18px',
//                   fontSize: 14,
//                   fontWeight: 600,
//                 }}
//               >
//                 Battle Settings
//               </h3>

//               <WaitingDetail
//                 label="COURSE"
//                 value={battle.course}
//               />

//               <WaitingDetail
//                 label="CAPACITY"
//                 value={`${battle.capacity} players`}
//               />

//               <WaitingDetail
//                 label="TIME / QUESTION"
//                 value={`${battle.timePerQuestion} seconds`}
//               />

//               <WaitingDetail
//                 label="QUESTIONS"
//                 value={battle.numberOfQuestions}
//               />

//               <WaitingDetail
//                 label="QUIZZES"
//                 value={battle.numberOfQuizzes}
//               />

//               <WaitingDetail
//                 label="HOST ROLE"
//                 value={battle.hostRole}
//               />

//               {/* STATUS */}
//               <div
//                 style={{
//                   marginTop: 20,
//                   padding: 13,
//                   background: 'rgba(134,239,172,0.04)',
//                   border:
//                     '1px solid rgba(134,239,172,0.1)',
//                   borderRadius: 9,
//                   textAlign: 'center',
//                 }}
//               >
//                 <div
//                   style={{
//                     fontSize: 8,
//                     color: '#86efac',
//                     fontWeight: 700,
//                     letterSpacing: '0.08em',
//                   }}
//                 >
//                   WAITING FOR PLAYERS
//                 </div>
//               </div>

//               {/* START */}
//               <button
//                 onClick={handleStartBattle}
//                 style={{
//                   width: '100%',
//                   marginTop: 15,
//                   background: '#fff',
//                   color: '#000',
//                   border: 'none',
//                   borderRadius: 8,
//                   padding: '12px',
//                   fontSize: 11,
//                   fontWeight: 700,
//                   cursor: 'pointer',
//                 }}
//               >
//                 Start Battle
//               </button>

//               <p
//                 style={{
//                   textAlign: 'center',
//                   fontSize: 8,
//                   color: 'rgba(255,255,255,0.22)',
//                   lineHeight: 1.5,
//                   margin: '10px 0 0',
//                 }}
//               >
//                 Starting the battle will begin the generated
//                 questions for all participants.
//               </p>
//             </div>
//               </div>
//             </div>
//           </div>
//         </main>
//       </div>
//     </div>
//   )
// }

// const briefingSlides = [
//   {
//     title: 'WELCOME, COMPETITORS.',
//     text: '',
//   },
//   {
//     title: '',
//     text: 'You have entered a place where knowledge decides who rises, and who disappears into the shadows.',
//   },
//   {
//     title: '',
//     text: 'The rules are simple. Read carefully. Think wisely. But be warned. Time is watching.',
//   },
//   {
//     title: '',
//     text: 'No phones. No notes. Only your mind against the questions ahead.',
//   },
//   {
//     title: '',
//     text: 'Some will test your memory and your nerve. DON\'T let the clock CATCH you.',
//   },
//   {
//     title: '',
//     text: 'The leaderboard is waiting. The quiz starts... NOW',
//   },
// ]

// const briefingDurationMs = 34000
// const briefingSlideDurationMs = briefingDurationMs / briefingSlides.length

// function BattleLaunch({
//   battle,
//   phase,
//   onCountdownComplete,
//   onBriefingComplete,
//   onBack,
// }) {
//   const countdownAudioRef = useRef(null)
//   const briefingAudioRef = useRef(null)
//   const onCountdownCompleteRef = useRef(onCountdownComplete)
//   const onBriefingCompleteRef = useRef(onBriefingComplete)
//   const [countdown, setCountdown] = useState(5)
//   const [briefingSlide, setBriefingSlide] = useState(0)
//   const [typedText, setTypedText] = useState('')

//   useEffect(() => {
//     onCountdownCompleteRef.current = onCountdownComplete
//   }, [onCountdownComplete])

//   useEffect(() => {
//     onBriefingCompleteRef.current = onBriefingComplete
//   }, [onBriefingComplete])

//   useEffect(() => {
//     if (phase !== 'countdown') return undefined

//     const audio = countdownAudioRef.current

//     if (audio) {
//       audio.currentTime = 0
//       audio.volume = 0.55
//       audio.play().catch(() => {})
//     }

//     const timer = window.setInterval(() => {
//       setCountdown((current) => {
//         if (current <= 1) {
//           window.clearInterval(timer)
//           onCountdownCompleteRef.current()
//           return 0
//         }

//         return current - 1
//       })
//     }, 1000)

//     return () => {
//       window.clearInterval(timer)
//       if (audio) {
//         audio.pause()
//         audio.currentTime = 0
//       }
//     }
//   }, [phase])

//   useEffect(() => {
//     if (phase !== 'briefing') return undefined

//     const audio = briefingAudioRef.current

//     if (audio) {
//       audio.volume = 0.6
//       audio.play().catch(() => {})
//     }

//     const timer = window.setInterval(() => {
//       setBriefingSlide((current) => {
//         if (current >= briefingSlides.length - 1) {
//           window.clearInterval(timer)
//           onBriefingCompleteRef.current()
//           return current
//         }

//         return current + 1
//       })
//     }, briefingSlideDurationMs)

//     return () => {
//       window.clearInterval(timer)
//       if (audio) {
//         audio.pause()
//         audio.currentTime = 0
//       }
//     }
//   }, [phase])

//   useEffect(() => {
//     if (phase !== 'briefing') return undefined

//     const slide = briefingSlides[briefingSlide]
//     const content = slide.title || slide.text
//     const characterIntervalMs = briefingSlideDurationMs / Math.max(content.length, 1)
//     let characterIndex = 0

//     const timer = window.setInterval(() => {
//       characterIndex += 1
//       setTypedText(content.slice(0, characterIndex))

//       if (characterIndex >= content.length) {
//         window.clearInterval(timer)
//       }
//     }, characterIntervalMs)

//     return () => window.clearInterval(timer)
//   }, [briefingSlide, phase])

//   if (phase === 'battle') {
//     return <BattleArena battle={battle} onBack={onBack} />
//   }

//   return (
//     <main
//       className="battle-arena"
//       style={{
//         minHeight: '100vh',
//         boxSizing: 'border-box',
//         display: 'grid',
//         placeItems: 'center',
//         padding: '48px 24px',
//         background: 'radial-gradient(circle at center, #24202a 0%, #09090b 62%)',
//         color: '#fff',
//         textAlign: 'center',
//       }}
//     >
//       <audio ref={countdownAudioRef} src="/sounds/pomodorotimer.mp3" preload="auto" />
//       <audio
//         ref={briefingAudioRef}
//         src="/sounds/welcomeCompetitors.mp3"
//         preload="auto"
//       />

//       {phase === 'countdown' ? (
//         <section aria-live="assertive">
//           <p
//             style={{
//               margin: '0 0 18px',
//               color: '#f5c98b',
//               fontFamily: '"Playwrite GB S", cursive',
//               fontSize: 14,
//               letterSpacing: '0.08em',
//             }}
//           >
//             {battle.battleName}
//           </p>
//           <div
//             style={{
//               fontFamily: '"Cookie", cursive',
//               fontSize: 'clamp(10rem, 28vw, 20rem)',
//               fontWeight: 400,
//               lineHeight: 0.8,
//               color: '#f5c98b',
//             }}
//           >
//             {countdown}
//           </div>
//           <p
//             style={{
//               margin: '28px 0 0',
//               color: 'rgba(255,255,255,0.58)',
//               fontFamily: '"Playwrite GB S", cursive',
//               fontSize: 13,
//             }}
//           >
//             Prepare yourself
//           </p>
//         </section>
//       ) : (
//         <section
//           style={{
//             width: 'min(780px, 100%)',
//             animation: 'battle-briefing-in 900ms ease both',
//           }}
//         >
//           <p
//             style={{
//               margin: '0 0 20px',
//               color: '#f5c98b',
//               fontFamily: '"Playwrite GB S", cursive',
//               fontSize: 13,
//               letterSpacing: '0.12em',
//             }}
//           >
//             {battle.course} / BATTLE BRIEFING
//           </p>
//           <div
//             style={{
//               minHeight: 'clamp(220px, 30vh, 320px)',
//               display: 'grid',
//               placeItems: 'center',
//               color: 'rgba(255,255,255,0.78)',
//               fontFamily: '"Playwrite GB S", cursive',
//               fontSize: 'clamp(14px, 2vw, 18px)',
//               lineHeight: 1.75,
//             }}
//           >
//             <article
//               key={briefingSlide}
//               style={{
//                 animation: 'battle-briefing-slide-in 500ms ease both',
//                 textAlign: 'left',
//                 whiteSpace: 'pre-wrap',
//                 overflowWrap: 'anywhere',
//               }}
//             >
//               {briefingSlides[briefingSlide].title && (
//                 <h1
//                   style={{
//                     margin: 0,
//                     fontFamily: '"Cookie", cursive',
//                     fontSize: 'clamp(4.5rem, 11vw, 8rem)',
//                     fontWeight: 400,
//                     lineHeight: 0.9,
//                     color: '#fff7e8',
//                   }}
//                 >
//                   {typedText}
//                 </h1>
//               )}
//               {briefingSlides[briefingSlide].text && (
//                 <p style={{ margin: 0 }}>
//                   {typedText}
//                 </p>
//               )}
//             </article>
//           </div>
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'center',
//               gap: 12,
//               marginTop: 34,
//             }}
//           >
//             <button
//               onClick={onBack}
//               style={{
//                 border: '1px solid rgba(245,201,139,0.55)',
//                 borderRadius: 8,
//                 padding: '11px 20px',
//                 background: 'rgba(245,201,139,0.1)',
//                 color: '#f5c98b',
//                 fontFamily: '"Playwrite GB S", cursive',
//                 cursor: 'pointer',
//               }}
//             >
//               Return to Study Battles
//             </button>
//             <button
//               onClick={() => onBriefingCompleteRef.current()}
//               style={{
//                 border: '1px solid rgba(255,255,255,0.24)',
//                 borderRadius: 8,
//                 padding: '11px 20px',
//                 background: 'rgba(255,255,255,0.08)',
//                 color: 'rgba(255,255,255,0.82)',
//                 fontFamily: '"Playwrite GB S", cursive',
//                 cursor: 'pointer',
//               }}
//             >
//               Skip
//             </button>
//           </div>
//         </section>
//       )}
//     </main>
//   )
// }

// const arenaQuestions = [
//   {
//     text: 'What is the main goal of\nArtificial Intelligence (AI)?',
//     options: {
//       A: 'To make computers faster',
//       B: 'To enable machines to perform tasks that normally require human intelligence',
//       C: 'To increase internet speed',
//       D: 'To store more data',
//     },
//     correctOption: 'B',
//     correctAnswer: 'To enable machines to perform tasks that normally require human intelligence',
//     explanation: 'AI allows computers and machines to perform tasks such as learning, reasoning, recognizing speech, understanding images, and making decisions.',
//   },
//   {
//     text: 'Which type of AI learns from data to make predictions or decisions without being explicitly programmed for every task?',
//     options: {
//       A: 'Machine Learning',
//       B: 'Computer Networking',
//       C: 'Database Management',
//       D: 'Cybersecurity',
//     },
//     correctOption: 'A',
//     correctAnswer: 'Machine Learning',
//     explanation: 'Machine Learning is a branch of AI where computers learn patterns from data and use those patterns to make predictions or decisions.',
//   },
//   {
//     text: 'Which of the following is an example\nof Generative AI?',
//     options: {
//       A: 'A calculator adding numbers',
//       B: 'A system that only sorts files alphabetically',
//       C: 'An AI that creates a new image from a text description',
//       D: 'A computer mouse',
//     },
//     correctOption: 'C',
//     correctAnswer: 'An AI that creates a new image from a text description',
//     explanation: 'Generative AI creates new content such as text, images, music, video, or code based on information it has learned.',
//   },
// ]

// function AnswerExplanationCard({ questionNumber, totalQuestions, correctOption, correctAnswer, explanation, reviewTimeLeft }) {
//   return (
//     <section
//       aria-live="polite"
//       style={{
//         width: '100%',
//         maxWidth: 570,
//         minHeight: 889,
//         boxSizing: 'border-box',
//         padding: '66px 62px 52px',
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'center',
//         background: 'radial-gradient(ellipse at 50% 40%, #202020 0%, #181818 48%, #121212 100%)',
//         border: '1px solid #353535',
//         borderRadius: 20,
//         color: '#f5f5f5',
//         animation: 'battle-briefing-slide-in 500ms ease both',
//       }}
//     >
//       <p style={{ margin: '0 0 18px', color: '#f04d43', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
//         Time is up
//       </p>
//       <p style={{ margin: '0 0 32px', color: '#e4e4e4', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '2px' }}>
//         QUESTION {questionNumber} OF {totalQuestions} ANSWER
//       </p>
//       <div style={{ padding: '24px 22px', border: '1px solid rgba(32, 230, 122, 0.5)', borderRadius: 11, background: 'rgba(32, 230, 122, 0.08)' }}>
//         <div style={{ color: '#20e67a', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
//           Correct answer
//         </div>
//         <div style={{ marginTop: 10, color: '#fff', fontFamily: 'Arial, sans-serif', fontSize: 22, fontWeight: 600, lineHeight: 1.35 }}>
//           {correctOption}. {correctAnswer}
//         </div>
//       </div>
//       <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
//         <div style={{ color: '#c8c8c8', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
//           Explanation
//         </div>
//         <p style={{ margin: '12px 0 0', color: 'rgba(255,255,255,0.78)', fontFamily: 'Arial, sans-serif', fontSize: 16, lineHeight: 1.65 }}>
//           {explanation}
//         </p>
//       </div>
//       <div style={{ marginTop: 28, color: '#f5c98b', fontFamily: 'Georgia, serif', fontSize: 24, textAlign: 'center' }}>
//         {questionNumber < totalQuestions
//           ? `Next question in ${reviewTimeLeft}s`
//           : `Battle complete in ${reviewTimeLeft}s`}
//       </div>
//     </section>
//   )
// }

// function BattleCompleteCard({ onBack }) {
//   return (
//     <section
//       style={{
//         width: '100%',
//         maxWidth: 570,
//         minHeight: 889,
//         boxSizing: 'border-box',
//         padding: '66px 62px 52px',
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'center',
//         alignItems: 'center',
//         background: 'radial-gradient(ellipse at 50% 40%, #202020 0%, #181818 48%, #121212 100%)',
//         border: '1px solid #353535',
//         borderRadius: 20,
//         color: '#f5f5f5',
//         textAlign: 'center',
//       }}
//     >
//       <div style={{ color: '#20e67a', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
//         Battle complete
//       </div>
//       <h2 style={{ margin: '20px 0 14px', fontFamily: '"Cookie", cursive', fontSize: 72, fontWeight: 400 }}>
//         Well played.
//       </h2>
//       <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontFamily: 'Arial, sans-serif', fontSize: 16, lineHeight: 1.6 }}>
//         You have completed all 3 questions.
//       </p>
//       <button onClick={onBack} style={{ ...arenaButtonStyle, marginTop: 32 }}>
//         Return to Study Battles
//       </button>
//     </section>
//   )
// }

// function BattleArena({ battle, onBack }) {
//   const questionDuration = 10
//   const [questionIndex, setQuestionIndex] = useState(0)
//   const [timeLeft, setTimeLeft] = useState(questionDuration)
//   const [reviewTimeLeft, setReviewTimeLeft] = useState(10)
//   const [answer, setAnswer] = useState(null)
//   const [battlePhase, setBattlePhase] = useState('question')
//   const currentQuestion = arenaQuestions[questionIndex]
//   const isReviewingAnswer = battlePhase === 'review'
//   const battleComplete = battlePhase === 'complete'

//   useEffect(() => {
//     if (battlePhase !== 'question') return undefined

//     const timer = window.setInterval(() => {
//       setTimeLeft((current) => {
//         if (current <= 1) {
//           window.clearInterval(timer)
//           setReviewTimeLeft(10)
//           setBattlePhase('review')
//           return 0
//         }

//         return current - 1
//       })
//     }, 1000)

//     return () => window.clearInterval(timer)
//   }, [battlePhase])

//   useEffect(() => {
//     if (battlePhase !== 'review') return undefined

//     const timer = window.setInterval(() => {
//       setReviewTimeLeft((current) => {
//         if (current <= 1) {
//           window.clearInterval(timer)

//           if (questionIndex < arenaQuestions.length - 1) {
//             setQuestionIndex((currentIndex) => currentIndex + 1)
//             setTimeLeft(questionDuration)
//             setAnswer(null)
//             setBattlePhase('question')
//             return 10
//           } else {
//             setBattlePhase('complete')
//           }

//           return 0
//         }

//         return current - 1
//       })
//     }, 1000)

//     return () => window.clearInterval(timer)
//   }, [battle.timePerQuestion, battlePhase, questionIndex])

//   return (
//     <main
//       style={{
//         minHeight: '100vh',
//         boxSizing: 'border-box',
//         padding: '55px 38px 38px',
//         background: 'radial-gradient(circle at 50% 42%, #191919 0%, #0b0b0b 58%, #050505 100%)',
//         color: '#fff',
//         fontFamily: '"Playwrite GB S", cursive',
//       }}
//     >
//       <div
//         style={{
//           maxWidth: 1350,
//           margin: '0 auto',
//           display: 'grid',
//           gridTemplateColumns: '295px minmax(500px, 1fr) 275px',
//           gap: 30,
//           alignItems: 'start',
//         }}
//       >
//         <header style={{ gridColumn: '1 / -1', position: 'relative' }}>
//           <p style={{ display: 'inline-block', margin: 0, padding: '5px 12px', borderRadius: 20, background: 'rgba(255,255,255,0.08)', fontSize: 9, letterSpacing: '0.12em', color: '#fff' }}>
//             LIVE MATCH: {battle.course.toUpperCase()}
//           </p>
//           <h1 style={{ margin: '8px 0 0', fontFamily: '"Cookie", cursive', fontSize: 48, fontWeight: 400, lineHeight: 1 }}>
//             Arena <span style={{ color: 'rgba(255,255,255,0.45)' }}>04</span>
//           </h1>
//           <div style={{ position: 'absolute', right: 0, top: 22, display: 'flex', alignItems: 'center', gap: 10, padding: '9px 14px', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, color: '#ddd', fontFamily: 'serif', fontSize: 13 }}>
//             <span style={{ fontFamily: 'sans-serif', fontSize: 16 }}>◷</span> 12:36
//           </div>
//         </header>

//         <ArenaPanel title="YOUR PROFILE" style={{ minHeight: 882 }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 18, borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
//             <div style={{ ...avatarStyle, width: 76, height: 76, borderRadius: '50%', background: 'linear-gradient(135deg, #0e2633, #050505)', color: '#fff', border: '1px solid #555' }}>AT</div>
//             <div>
//               <div style={{ fontSize: 20 }}>Alex Thorne</div>
//               <small style={{ color: '#777', fontSize: 10 }}>LEVEL 42 ARCHITECT</small>
//             </div>
//           </div>
//           <div style={{ padding: '42px 0 0' }}>
//             <div style={{ color: '#c8c8c8', fontSize: 13, letterSpacing: '0.1em' }}>YOUR SCORE</div>
//             <div style={{ marginTop: 8, fontFamily: 'serif', fontSize: 45 }}>840 <small style={{ fontFamily: 'sans-serif', fontSize: 16, color: '#888' }}>XP</small></div>
//           </div>
//           <div style={{ display: 'grid', gap: 21, padding: '18px 0', fontSize: 14, color: '#aaa' }}>
//             <span><b style={{ color: '#20e67a', marginRight: 15 }}>✓</b> Correct Answers <strong style={{ float: 'right', color: '#fff' }}>6</strong></span>
//             <span><b style={{ color: '#f04d43', marginRight: 15 }}>×</b> Wrong Answers <strong style={{ float: 'right', color: '#fff' }}>1</strong></span>
//             <span><b style={{ color: '#5cc7ff', marginRight: 15 }}>?</b> Questions Answered <strong style={{ float: 'right', color: '#fff' }}>7/20</strong></span>
//           </div>
//           <div style={{ paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
//             <div style={{ color: '#aaa', fontSize: 9, letterSpacing: '0.1em' }}>CURRENT STREAK</div>
//             <div style={{ marginTop: 16, textAlign: 'center', fontSize: 53 }}>🔥 5</div>
//             <div style={{ textAlign: 'center', color: '#aaa', fontSize: 13 }}>Questions</div>
//             <div style={{ margin: '12px auto 0', width: 'fit-content', padding: '4px 9px', border: '1px solid #8d6500', borderRadius: 4, color: '#ffc42e', fontSize: 9 }}>Great going!</div>
//           </div>
//         </ArenaPanel>

//         <section
//           style={{
//             width: '100%',
//             maxWidth: 570,
//             minWidth: 0,
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center',
//           }}
//         >
//           {battlePhase === 'question' ? (
//             <QuestionCard
//               key={currentQuestion.text}
//               question={currentQuestion.text}
//               questionNumber={questionIndex + 1}
//               totalQuestions={arenaQuestions.length}
//               options={currentQuestion.options}
//               timeLeft={timeLeft}
//               maxTime={questionDuration}
//               onAnswer={setAnswer}
//             />
//           ) : battleComplete ? (
//             <BattleCompleteCard onBack={onBack} />
//           ) : (
//             <AnswerExplanationCard
//               questionNumber={questionIndex + 1}
//               totalQuestions={arenaQuestions.length}
//               correctOption={currentQuestion.correctOption}
//               correctAnswer={currentQuestion.correctAnswer}
//               explanation={currentQuestion.explanation}
//               reviewTimeLeft={reviewTimeLeft}
//             />
//           )}
//           <div style={{ width: '100%', maxWidth: 570, marginTop: 52, display: 'flex', alignItems: 'center', gap: 29 }}>
//             <div style={{ flex: 1, height: 11, overflow: 'hidden', borderRadius: 99, background: '#202020' }}>
//               <div style={{ width: `${(timeLeft / 44) * 100}%`, height: '100%', borderRadius: 99, background: '#f3f3f3', transition: 'width 1s linear' }} />
//             </div>
//             <span style={{ minWidth: 24, fontFamily: 'serif', fontSize: 16 }}>
//               {isReviewingAnswer && !battleComplete ? `${reviewTimeLeft}s` : `${timeLeft}s`}
//             </span>
//           </div>
//         </section>

//         <div>
//           <ArenaPanel title="REAL-TIME RANK">
//           {['Alex Thorne        840', 'Sarah Jenkins      720', 'Leo Valenti          510', 'Maria Ross          495', 'Keiji Satou          320'].map((entry, index) => (
//             <div key={entry} style={{ padding: '13px 0', borderBottom: '1px solid rgba(255,255,255,0.07)', color: index < 3 ? '#ddd' : '#666', fontSize: 12, whiteSpace: 'pre' }}>
//               {index + 1}  {entry}
//             </div>
//           ))}
//           </ArenaPanel>
//           <ArenaPanel title="EARN MORE POINTS">
//             <div style={{ display: 'grid', gap: 14, fontSize: 9, color: '#ddd' }}>
//               <span>1 Correct Answer <b style={{ float: 'right', color: '#20e67a' }}>+20 pts</b></span>
//               <span>Streak Bonus (5) <b style={{ float: 'right', color: '#ffc42e' }}>+10 pts</b></span>
//             </div>
//             <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
//               <div style={{ color: '#777', fontSize: 9, letterSpacing: '0.1em' }}>TOTAL POINTS</div>
//               <div style={{ marginTop: 4, fontFamily: '"Cookie", cursive', fontSize: 34 }}>30 <small style={{ fontFamily: '"Playwrite GB S", cursive', fontSize: 9, color: '#888' }}>XP</small></div>
//             </div>
//           </ArenaPanel>
//         </div>
//       </div>
//       <button onClick={onBack} style={{ ...arenaButtonStyle, display: 'block', margin: '32px auto 0' }}>
//         Return to Study Battles
//       </button>
//     </main>
//   )
// }

// function ArenaPanel({ title, children, style = {} }) {
//   return (
//     <section style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: 19, padding: 25, background: 'linear-gradient(135deg, #191919, #0a0a0a)', ...style }}>
//       <h2 style={{ margin: '0 0 16px', fontSize: 13, letterSpacing: '0.14em', color: '#c8c8c8', fontWeight: 400 }}>{title}</h2>
//       {children}
//     </section>
//   )
// }

// const arenaRowStyle = {
//   display: 'flex',
//   alignItems: 'center',
//   gap: 10,
//   padding: '13px 0',
//   borderBottom: '1px solid rgba(255,255,255,0.07)',
// }

// const avatarStyle = {
//   width: 36,
//   height: 36,
//   borderRadius: 7,
//   display: 'grid',
//   placeItems: 'center',
//   flexShrink: 0,
//   fontSize: 9,
//   fontWeight: 700,
// }

// const arenaButtonStyle = {
//   border: '1px solid rgba(245,201,139,0.55)',
//   borderRadius: 8,
//   padding: '11px 20px',
//   background: 'rgba(245,201,139,0.1)',
//   color: '#f5c98b',
//   fontFamily: '"Playwrite GB S", cursive',
//   cursor: 'pointer',
// }

// /* =============================================================
//    WAITING DETAIL
// ============================================================= */

// function WaitingDetail({ label, value }) {
//   return (
//     <div
//       style={{
//         display: 'flex',
//         justifyContent: 'space-between',
//         gap: 15,
//         padding: '11px 0',
//         borderBottom: '1px solid rgba(255,255,255,0.04)',
//       }}
//     >
//       <span
//         style={{
//           fontSize: 8,
//           color: 'rgba(255,255,255,0.28)',
//           letterSpacing: '0.05em',
//         }}
//       >
//         {label}
//       </span>

//       <span
//         style={{
//           fontSize: 9,
//           color: 'rgba(255,255,255,0.65)',
//           textAlign: 'right',
//         }}
//       >
//         {value}
//       </span>
//     </div>
//   )
// }

// /* =============================================================
//    INPUT STYLE
// ============================================================= */

// const inputStyle = {
//   width: '100%',
//   boxSizing: 'border-box',
//   background: '#0b0b0e',
//   color: '#fff',
//   border: '1px solid rgba(255,255,255,0.08)',
//   borderRadius: 8,
//   padding: '11px 12px',
//   outline: 'none',
//   fontSize: 11,
//   fontFamily: "'Inter', sans-serif",
// }

'use client'
import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import QuestionCard from '@/components/battle/QuestionCard'
import { useAuth } from '@/context/AuthContext'
import api from '@/services/api'

function getNameFromProfile(profile) {
  if (!profile || typeof profile !== 'object') return ''

  const directName = profile.full_name || profile.fullName || profile.display_name || profile.displayName || profile.name
  if (typeof directName === 'string' && directName.trim()) return directName.trim()

  const firstName = profile.first_name || profile.firstName
  const lastName = profile.last_name || profile.lastName
  const combinedName = [firstName, lastName].filter((part) => typeof part === 'string' && part.trim()).join(' ')
  if (combinedName) return combinedName

  return getNameFromProfile(profile.user || profile.profile || profile.student)
}

function resolvePlayerName(authUser) {
  if (typeof window !== 'undefined') {
    for (const key of ['student_profile', 'user_profile', 'profile', 'current_user', 'currentUser', 'auth_user', 'logged_in_user']) {
      try {
        const profile = JSON.parse(localStorage.getItem(key) || 'null')
        const profileName = getNameFromProfile(profile)
        if (profileName) return profileName
      } catch {
        // Ignore missing or malformed cached profile data.
      }
    }
  }

  const authName = getNameFromProfile(authUser)
  if (authName) return authName
  if (authUser?.email) return authUser.email.split('@')[0]
  return 'Student'
}

function getPlayerInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('') || 'S'
}

const waitingBattleSounds = [
  '/sounds/waitingbattleColdinthewinter.mp3',
  '/sounds/waitingbattleDidItellyouthatimissu.mp3',
  '/sounds/waitingbattleEthereal.mp3',
  '/sounds/waitingbattleFlaws.mp3',
  '/sounds/waitingbattleGoinghome.mp3',
  '/sounds/waitingbattleHerewithme.mp3',
  '/sounds/waitingbattleLifeambiencepeace.mp3',
  '/sounds/waitingbattleMoogcity.mp3',
  '/sounds/waitingbattleOneheart.mp3',
  '/sounds/waitingbattleSparkydeathcap.mp3',
  '/sounds/waitingbattleYou.mp3',
]

export default function StudyBattle() {
  const { user: authUser } = useAuth()
  const playerName = resolvePlayerName(authUser)
  /* =========================================================
     STATE
  ========================================================= */
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedBattle, setSelectedBattle] = useState(null)
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [formData, setFormData] = useState({
    battleName: '',
    course: '',
    capacity: 10,
    timePerQuestion: 30,
    numberOfQuestions: 10,
    numberOfQuizzes: 1,
    hostRole: 'Host & Player',
  })

  /* =========================================================
     SAMPLE BATTLES
  ========================================================= */
  const [battles, setBattles] = useState([
    {
      id: 1,
      battleName: 'Friday Night Physics',
      course: 'Quantum Physics',
      host: 'Alex Thorne',
      capacity: 10,
      players: 7,
      timePerQuestion: 30,
      numberOfQuestions: 20,
      numberOfQuizzes: 2,
      hostRole: 'Host & Player',
      status: 'ongoing',
      battleCode: 'QPHY-4821',
    },
    {
      id: 2,
      battleName: 'Database Masters',
      course: 'Database Systems',
      host: 'Sarah Jenkins',
      capacity: 15,
      players: 11,
      timePerQuestion: 45,
      numberOfQuestions: 25,
      numberOfQuizzes: 3,
      hostRole: 'Host',
      status: 'ongoing',
      battleCode: 'DBMS-2934',
    },
    {
      id: 3,
      battleName: 'Networking Challenge',
      course: 'Computer Networks',
      host: 'Leo Valenti',
      capacity: 12,
      players: 8,
      timePerQuestion: 30,
      numberOfQuestions: 20,
      numberOfQuizzes: 2,
      hostRole: 'Moderator',
      status: 'ongoing',
      battleCode: 'NET-7612',
    },
    {
      id: 4,
      battleName: 'Software Engineering Arena',
      course: 'Software Engineering',
      host: 'Maria Ross',
      capacity: 20,
      players: 4,
      timePerQuestion: 60,
      numberOfQuestions: 30,
      numberOfQuizzes: 3,
      hostRole: 'Host & Player',
      status: 'waiting',
      battleCode: 'SE-8492',
    },
    {
      id: 5,
      battleName: 'AI Fundamentals Battle',
      course: 'Artificial Intelligence',
      host: 'Keiji Satou',
      capacity: 10,
      players: 7,
      timePerQuestion: 30,
      numberOfQuestions: 20,
      numberOfQuizzes: 2,
      hostRole: 'Host',
      status: 'waiting',
      battleCode: 'QPHY-4821',
    },
    {
      id: 6,
      battleName: 'Cybersecurity Showdown',
      course: 'Cybersecurity',
      host: 'David Kim',
      capacity: 15,
      players: 1,
      timePerQuestion: 30,
      numberOfQuestions: 20,
      numberOfQuizzes: 2,
      hostRole: 'Host & Player',
      status: 'waiting',
      battleCode: 'CYBER-1192',
    },
  ])

  /* =========================================================
     FORM HANDLERS
  ========================================================= */
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      ...(name === 'hostRole' && value === 'You Only'
        ? { capacity: 1 }
        : {}),
      [name]: value,
    }))
  }

  const handleCreateBattle = (e) => {
    e.preventDefault()
    const newBattle = {
      id: Date.now(),
      battleName: formData.battleName,
      course: formData.course,
      host: playerName,
      hostUserId: authUser?.id || null,
      createdByCurrentUser: true,
      capacity: Number(formData.capacity),
      players: 1,
      timePerQuestion: Number(formData.timePerQuestion),
      numberOfQuestions: Number(formData.numberOfQuestions),
      numberOfQuizzes: Number(formData.numberOfQuizzes),
      hostRole: formData.hostRole,
      status: 'waiting',
      battleCode: `${formData.course
        .substring(0, 4)
        .toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`,
    }
    setBattles((prev) => [newBattle, ...prev])
    setFormData({
      battleName: '',
      course: '',
      capacity: 10,
      timePerQuestion: 30,
      numberOfQuestions: 10,
      numberOfQuizzes: 1,
      hostRole: 'Host & Player',
    })
    setShowCreateForm(false)
  }

  /* =========================================================
     JOIN BATTLE
  ========================================================= */
  const handleJoinBattle = (battle) => {
    if (battle.status === 'ongoing') {
      alert('This Study Battle is already live. New participants cannot join now.')
      return
    }
    setSelectedBattle(battle)
  }

  /* =========================================================
     WAITING ROOM
  ========================================================= */
  if (selectedBattle) {
    return (
      <WaitingRoom
        battle={selectedBattle}
        onBack={() => setSelectedBattle(null)}
      />
    )
  }

  /* =========================================================
     FILTER BATTLES
  ========================================================= */
  const ongoingBattles = battles.filter(
    (battle) => battle.status === 'ongoing'
  )
  const waitingBattles = battles.filter(
    (battle) => battle.status === 'waiting'
  )
  const myBattles = battles.filter(
    (battle) => battle.createdByCurrentUser || (authUser?.id && battle.hostUserId === authUser.id)
  )

  const searchedBattles = battles.filter((battle) => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return true
    return [battle.battleName, battle.battleCode].some((value) =>
      value.toLowerCase().includes(query)
    )
  })

  const displayedBattles =
    activeTab === 'ongoing'
      ? searchedBattles.filter((battle) => battle.status === 'ongoing')
      : activeTab === 'waiting'
        ? searchedBattles.filter((battle) => battle.status === 'waiting')
        : activeTab === 'mine'
          ? searchedBattles.filter((battle) => battle.createdByCurrentUser || (authUser?.id && battle.hostUserId === authUser.id))
          : searchedBattles

  /* =========================================================
     MAIN PAGE
  ========================================================= */
  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#09090b',
        color: '#fff',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
        }}
      >
        {/* PAGE */}
        <main
          style={{
            padding: '34px 40px 50px',
          }}
        >
          {/* =====================================================
              PAGE HEADER
          ===================================================== */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 20,
              marginBottom: 25,
            }}
          >
            <div>
              <span
                style={{
                  display: 'inline-block',
                  fontSize: 9,
                  fontWeight: 700,
                  color: 'rgba(255,255,255,0.35)',
                  letterSpacing: '0.12em',
                  marginBottom: 8,
                }}
              >
                COMPETITIVE LEARNING
              </span>
              <h1
                style={{
                  margin: 0,
                  fontSize: 38,
                  fontWeight: 400,
                  fontFamily: "'Cormorant Garamond', serif",
                }}
              >
                Study Battle
              </h1>
              <p
                style={{
                  margin: '8px 0 0',
                  fontSize: 12,
                  color: 'rgba(255,255,255,0.4)',
                  maxWidth: 520,
                  lineHeight: 1.6,
                }}
              >
                Challenge other learners, test your knowledge and compete
                in real-time study battles.
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                gap: 12,
              }}
            >
              {/* CREATE BUTTON */}
              <button
                onClick={() => setShowCreateForm(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: '#fff',
                  color: '#000',
                  border: 'none',
                  borderRadius: 9,
                  padding: '12px 18px',
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ fontSize: 17 }}>+</span>
                Create New Battle
              </button>

              {/* SEARCH */}
              <form
                className="battle-search-form"
                onSubmit={(event) => event.preventDefault()}
              >
                <span className="battle-search-fancy-bg" />
                <label htmlFor="study-battle-search">
                  <Search className="battle-search-icon" aria-hidden="true" />
                  <input
                    id="study-battle-search"
                    className="battle-search-input"
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search by battle name or code"
                    aria-label="Search Study Battles by name or battle code"
                  />
                  <button
                    className="battle-search-close"
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear Study Battle search"
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                </label>
              </form>
            </div>
          </div>

          {/* =====================================================
              BATTLE NAVIGATION
          ===================================================== */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              marginBottom: 30,
              padding: 4,
              background: '#000',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: 999,
              boxShadow:
                'inset 0 1px 2px rgba(255,255,255,0.08), 0 2px 8px rgba(0,0,0,0.4)',
              width: 'fit-content',
              maxWidth: '100%',
              overflowX: 'auto',
              scrollbarWidth: 'none',
            }}
          >
            <BattleTab
              label="All Battles"
              count={battles.length}
              active={activeTab === 'all'}
              onClick={() => setActiveTab('all')}
            />
            <BattleTab
              label="Ongoing"
              count={ongoingBattles.length}
              active={activeTab === 'ongoing'}
              onClick={() => setActiveTab('ongoing')}
              live
            />
            <BattleTab
              label="Waiting"
              count={waitingBattles.length}
              active={activeTab === 'waiting'}
              onClick={() => setActiveTab('waiting')}
            />
            <BattleTab
              label="My Battles"
              count={myBattles.length}
              active={activeTab === 'mine'}
              onClick={() => setActiveTab('mine')}
            />
          </div>

          {/* =====================================================
              FILTERED BATTLES
          ===================================================== */}
          <section>
            <SectionHeader
              title={
                activeTab === 'ongoing'
                  ? 'Ongoing Battles'
                  : activeTab === 'waiting'
                    ? 'Waiting for Players'
                    : activeTab === 'mine'
                      ? 'My Battles'
                      : 'All Battles'
              }
              subtitle={
                activeTab === 'ongoing'
                  ? 'Jump into a battle that is already in progress.'
                  : activeTab === 'waiting'
                    ? 'Join a battle before it starts.'
                    : activeTab === 'mine'
                      ? 'Battles created by you.'
                      : 'Browse all available Study Battles.'
              }
              count={displayedBattles.length}
              live={activeTab === 'ongoing'}
            />

            {displayedBattles.length > 0 ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: 16,
                  justifyContent: 'start',
                }}
              >
                {displayedBattles.map((battle) => (
                  <BattleCard
                    key={battle.id}
                    battle={battle}
                    onJoin={handleJoinBattle}
                  />
                ))}
              </div>
            ) : (
              <EmptyBattleState
                title={
                  activeTab === 'ongoing'
                    ? 'No ongoing battles'
                    : activeTab === 'waiting'
                      ? 'No battles waiting for players'
                      : activeTab === 'mine'
                        ? 'No battles created yet'
                        : 'No battles available'
                }
                description={
                  activeTab === 'ongoing'
                    ? 'There are currently no battles in progress.'
                    : activeTab === 'waiting'
                      ? 'There are currently no battles open for players.'
                      : activeTab === 'mine'
                        ? 'Create a Study Battle and invite your classmates.'
                        : 'Create the first Study Battle and invite your classmates.'
                }
              />
            )}
          </section>
        </main>
      </div>

      {/* =========================================================
          CREATE BATTLE MODAL
      ========================================================= */}
      {showCreateForm && (
        <CreateBattleModal
          formData={formData}
          onChange={handleChange}
          onClose={() => setShowCreateForm(false)}
          onSubmit={handleCreateBattle}
        />
      )}
    </div>
  )
}

/* =============================================================
   BATTLE TAB
============================================================= */
function BattleTab({
  label,
  count,
  active,
  onClick,
  live,
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        border: active
          ? '1px solid rgba(255,255,255,0.12)'
          : '1px solid transparent',
        borderRadius: 999,
        padding: '12px 26px',
        background: active
          ? 'linear-gradient(180deg, #242424 0%, #1a1a1a 100%)'
          : 'transparent',
        color: active
          ? '#fff'
          : '#777',
        fontSize: 15,
        fontWeight: active ? 500 : 400,
        cursor: 'pointer',
        whiteSpace: 'nowrap',
        boxShadow: active
          ? 'inset 0 1px 1px rgba(255,255,255,0.08), 0 1px 3px rgba(0,0,0,0.5)'
          : 'none',
        transition: 'all 0.2s ease',
      }}
    >
      {live && (
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#ef4444',
            boxShadow: '0 0 6px rgba(239,68,68,0.6)',
          }}
        />
      )}
      <span>{label}</span>
      <span
        style={{
          color: active ? '#aaa' : '#555',
          fontSize: 13,
          fontWeight: 500,
        }}
      >
        {count}
      </span>
    </button>
  )
}

/* =============================================================
   SECTION HEADER
============================================================= */
function SectionHeader({ title, subtitle, count, live }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 10,
      }}
    >
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 9,
          }}
        >
          {live && (
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: '#f87171',
                display: 'inline-block',
              }}
            />
          )}
          <h2
            style={{
              margin: 0,
              fontSize: 17,
              fontWeight: 500,
            }}
          >
            {title}
          </h2>
        </div>
        <p
          style={{
            margin: '5px 0 0',
            fontSize: 10,
            color: 'rgba(255,255,255,0.3)',
          }}
        >
          {subtitle}
        </p>
      </div>

      <span
        style={{
          fontSize: 10,
          fontFamily: 'monospace',
          color: 'rgba(255,255,255,0.3)',
        }}
      >
        {String(count).padStart(2, '0')} BATTLES
      </span>
    </div>
  )
}

/* =============================================================
   BATTLE CARD
============================================================= */
function BattleCard({ battle, onJoin }) {
  const isOngoing = battle.status === 'ongoing'
  const progress =
    battle.capacity > 0
      ? (battle.players / battle.capacity) * 100
      : 0

  return (
    <div
      style={{
        width: '100%',
        aspectRatio: '0.82 / 1',
        display: 'flex',
        flexDirection: 'column',
        background: '#111113',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 22,
        overflow: 'hidden',
        boxShadow:
          '0 8px 30px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.025)',
      }}
    >
      {/* HEADER */}
      <div
        style={{
          padding: '20px 22px 18px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          flex: '0 0 30%',
          minHeight: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              padding: '8px 13px',
              borderRadius: 999,
              background: isOngoing
                ? 'rgba(248,113,113,0.08)'
                : 'rgba(234,179,8,0.10)',
              border: isOngoing
                ? '1px solid rgba(248,113,113,0.24)'
                : '1px solid rgba(234,179,8,0.32)',
              color: isOngoing ? '#ff8585' : '#f7d15a',
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: isOngoing ? '#ff8585' : '#f7d15a',
                boxShadow: isOngoing
                  ? '0 0 7px rgba(255,133,133,0.45)'
                  : '0 0 7px rgba(247,209,90,0.35)',
                flexShrink: 0,
              }}
            />
            {isOngoing ? 'LIVE NOW' : 'WAITING'}
          </span>

          <span
            style={{
              fontSize: 10,
              fontFamily: 'monospace',
              color: 'rgba(255,255,255,0.30)',
              whiteSpace: 'nowrap',
            }}
          >
            {battle.battleCode}
          </span>
        </div>

        <h3
          style={{
            margin: '17px 0 7px',
            fontSize: 20,
            lineHeight: 1.2,
            fontWeight: 500,
            color: '#f5f5f5',
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            letterSpacing: '-0.025em',
            whiteSpace: 'normal',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {battle.battleName}
        </h3>

        <div
          style={{
            fontSize: 12,
            lineHeight: 1.3,
            color: 'rgba(255,255,255,0.38)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {battle.course}
        </div>
      </div>

      {/* HOST + PLAYERS */}
      <div
        style={{
          padding: '17px 22px 18px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          flex: '0 0 25%',
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 13,
            marginBottom: 15,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: '#232326',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 14,
              fontWeight: 700,
              color: '#f2f2f2',
              flexShrink: 0,
            }}
          >
            {battle.host
              .split(' ')
              .map((word) => word[0])
              .join('')
              .substring(0, 2)}
          </div>

          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 14,
                lineHeight: 1.2,
                color: 'rgba(255,255,255,0.76)',
                marginBottom: 3,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {battle.host}
            </div>

            <div
              style={{
                fontSize: 11,
                color: 'rgba(255,255,255,0.30)',
              }}
            >
              {battle.hostRole}
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 9,
          }}
        >
          <span
            style={{
              fontSize: 10,
              color: 'rgba(255,255,255,0.38)',
            }}
          >
            PLAYERS
          </span>

          <span
            style={{
              fontSize: 13,
              fontFamily: 'monospace',
              color: 'rgba(255,255,255,0.48)',
            }}
          >
            {battle.players}/{battle.capacity}
          </span>
        </div>

        <div
          style={{
            width: '100%',
            height: 6,
            borderRadius: 999,
            background: 'rgba(255,255,255,0.07)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${Math.min(progress, 100)}%`,
              height: '100%',
              borderRadius: 999,
              background: '#ff7272',
              boxShadow: '0 0 8px rgba(255,114,114,0.16)',
            }}
          />
        </div>
      </div>

      {/* DETAILS */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          background: 'rgba(255,255,255,0.018)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          flex: '0 0 27%',
          minHeight: 0,
        }}
      >
        <LargeDetail
          label="TIME / QUESTION"
          value={`${battle.timePerQuestion}s`}
        />
        <LargeDetail
          label="QUESTIONS"
          value={battle.numberOfQuestions}
        />
        <LargeDetail
          label="QUIZZES"
          value={battle.numberOfQuizzes}
        />
        <LargeDetail
          label="CAPACITY"
          value={battle.capacity}
        />
      </div>

      {/* JOIN */}
      <div
        style={{
          padding: '14px 22px 18px',
          flex: '1 1 auto',
          minHeight: 0,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <button
          onClick={() => onJoin(battle)}
          style={{
            width: '100%',
            height: 48,
            border: 'none',
            background: '#fff',
            color: '#080808',
            borderRadius: 12,
            padding: '11px 16px',
            fontSize: 15,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
          }}
        >
          Join Battle
        </button>
      </div>
    </div>
  )
}

/* =============================================================
   LARGE DETAIL
============================================================= */
function LargeDetail({ label, value }) {
  return (
    <div
      style={{
        minHeight: 0,
        padding: '15px 18px',
        borderRight: '1px solid rgba(255,255,255,0.035)',
        borderBottom: '1px solid rgba(255,255,255,0.035)',
      }}
    >
      <div
        style={{
          fontSize: 9,
          lineHeight: 1.2,
          color: 'rgba(255,255,255,0.28)',
          marginBottom: 7,
          letterSpacing: '0.02em',
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 13,
          lineHeight: 1.2,
          color: 'rgba(255,255,255,0.72)',
          fontFamily: 'monospace',
        }}
      >
        {value}
      </div>
    </div>
  )
}

/* =============================================================
   SMALL DETAIL
============================================================= */
function SmallDetail({ label, value }) {
  return (
    <div
      style={{
        padding: '11px 13px',
      }}
    >
      <div
        style={{
          fontSize: 7,
          color: 'rgba(255,255,255,0.25)',
          letterSpacing: '0.05em',
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 11,
          color: 'rgba(255,255,255,0.65)',
          fontFamily: 'monospace',
        }}
      >
        {value}
      </div>
    </div>
  )
}

/* =============================================================
   EMPTY BATTLE STATE
============================================================= */
function EmptyBattleState({ title, description }) {
  return (
    <div
      style={{
        padding: 70,
        textAlign: 'center',
        background: '#111114',
        borderRadius: 16,
        border: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div
        style={{
          fontSize: 35,
          marginBottom: 15,
          opacity: 0.4,
        }}
      >
        ⚔
      </div>
      <h3
        style={{
          margin: '0 0 8px',
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 24,
          fontWeight: 400,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          margin: 0,
          color: 'rgba(255,255,255,0.35)',
          fontSize: 12,
        }}
      >
        {description}
      </p>
    </div>
  )
}

/* =============================================================
   CREATE BATTLE MODAL
============================================================= */
function CreateBattleModal({
  formData,
  onChange,
  onClose,
  onSubmit,
}) {
  const totalBattleSeconds = Number(formData.timePerQuestion) * Number(formData.numberOfQuestions)

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(0,0,0,0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 650,
          maxHeight: '92vh',
          overflowY: 'auto',
          background: '#111114',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 17,
          padding: 30,
          boxShadow: '0 30px 100px rgba(0,0,0,0.55)',
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 28,
          }}
        >
          <div>
            <span
              style={{
                fontSize: 8,
                fontWeight: 700,
                color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.1em',
              }}
            >
              CREATE COMPETITION
            </span>
            <h2
              style={{
                margin: '6px 0 0',
                fontSize: 31,
                fontWeight: 400,
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Start a New Study Battle
            </h2>
            <p
              style={{
                margin: '6px 0 0',
                fontSize: 11,
                color: 'rgba(255,255,255,0.35)',
              }}
            >
              Configure your battle and invite other learners.
            </p>
          </div>

          <button
            onClick={onClose}
            style={{
              width: 31,
              height: 31,
              borderRadius: 7,
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              color: 'rgba(255,255,255,0.6)',
              fontSize: 18,
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={onSubmit}>
          {/* BATTLE NAME */}
          <FormField label="STUDY BATTLE NAME">
            <input
              type="text"
              name="battleName"
              value={formData.battleName}
              onChange={onChange}
              placeholder="e.g. Friday Night Physics Battle"
              required
              style={inputStyle}
            />
          </FormField>

          {/* COURSE */}
          <FormField label="COURSE">
            <select
              name="course"
              value={formData.course}
              onChange={onChange}
              required
              style={inputStyle}
            >
              <option value="">Choose a course</option>
              <option value="Quantum Physics">
                Quantum Physics
              </option>
              <option value="Data Structures">
                Data Structures
              </option>
              <option value="Database Systems">
                Database Systems
              </option>
              <option value="Computer Networks">
                Computer Networks
              </option>
              <option value="Software Engineering">
                Software Engineering
              </option>
              <option value="Artificial Intelligence">
                Artificial Intelligence
              </option>
              <option value="Cybersecurity">
                Cybersecurity
              </option>
              <option value="Web Development">
                Web Development
              </option>
              <option value="Information Systems">
                Information Systems
              </option>
            </select>
          </FormField>

          {/* CAPACITY + TIME */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 15,
            }}
          >
            <FormField label="NUMBER OF PARTICIPANTS">
              <input
                type="number"
                name="capacity"
                min={formData.hostRole === 'You Only' ? 1 : 2}
                max="100"
                value={formData.capacity}
                onChange={onChange}
                disabled={formData.hostRole === 'You Only'}
                required
                style={inputStyle}
              />
            </FormField>

            <FormField label="TIME PER QUESTION">
              <select
                name="timePerQuestion"
                value={formData.timePerQuestion}
                onChange={onChange}
                style={inputStyle}
              >
                <option value="10">10 seconds</option>
                <option value="20">20 seconds</option>
                <option value="30">30 seconds</option>
                <option value="45">45 seconds</option>
                <option value="60">60 seconds</option>
                <option value="90">90 seconds</option>
                <option value="120">2 minutes</option>
              </select>
            </FormField>
          </div>

          {/* QUESTIONS + QUIZZES */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 15,
            }}
          >
            <FormField label="NUMBER OF QUESTIONS TO GENERATE">
              <input
                type="number"
                name="numberOfQuestions"
                min="1"
                max="100"
                value={formData.numberOfQuestions}
                onChange={onChange}
                required
                style={inputStyle}
              />
            </FormField>

            <FormField label="NUMBER OF QUIZZES TO GENERATE">
              <input
                type="number"
                name="numberOfQuizzes"
                min="1"
                max="20"
                value={formData.numberOfQuizzes}
                onChange={onChange}
                required
                style={inputStyle}
              />
            </FormField>
          </div>

          {/* HOST ROLE */}
          <FormField label="HOST ROLE">
            <select
              name="hostRole"
              value={formData.hostRole}
              onChange={onChange}
              style={inputStyle}
            >
              <option value="Host & Player">Host & Player</option>
              <option value="You Only">You Only</option>
            </select>
          </FormField>

          {/* SUMMARY */}
          <div
            style={{
              marginTop: 20,
              padding: 16,
              background: 'rgba(255,255,255,0.025)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: 10,
            }}
          >
            <div
              style={{
                fontSize: 8,
                fontWeight: 700,
                color: 'rgba(255,255,255,0.25)',
                letterSpacing: '0.08em',
                marginBottom: 13,
              }}
            >
              BATTLE PREVIEW
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: 12,
              }}
            >
              <SummaryItem
                label="PLAYERS"
                value={formData.capacity}
              />
              <SummaryItem
                label="QUESTIONS"
                value={formData.numberOfQuestions}
              />
              <SummaryItem
                label="QUIZZES"
                value={formData.numberOfQuizzes}
              />
              <SummaryItem
                label="TIME / Q"
                value={`${formData.timePerQuestion}s`}
              />
              <SummaryItem
                label="TOTAL TIME"
                value={formatBattleDuration(totalBattleSeconds)}
              />
            </div>
          </div>

          {/* ACTIONS */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 10,
              marginTop: 25,
            }}
          >
            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'transparent',
                color: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 8,
                padding: '11px 19px',
                fontSize: 11,
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                background: '#fff',
                color: '#000',
                border: 'none',
                borderRadius: 8,
                padding: '11px 22px',
                fontSize: 11,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Create Study Battle
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

/* =============================================================
   FORM FIELD
============================================================= */
function FormField({ label, children }) {
  return (
    <div style={{ marginBottom: 17 }}>
      <label
        style={{
          display: 'block',
          fontSize: 8,
          fontWeight: 700,
          color: 'rgba(255,255,255,0.32)',
          letterSpacing: '0.08em',
          marginBottom: 4,
        }}
      >
        {label}
      </label>
      {children}
    </div>
  )
}

/* =============================================================
   SUMMARY ITEM
============================================================= */
function SummaryItem({ label, value }) {
  return (
    <div>
      <div
        style={{
          color: 'rgba(255,255,255,0.25)',
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 11,
          fontFamily: 'monospace',
          color: 'rgba(255,255,255,0.75)',
        }}
      >
        {value}
      </div>
    </div>
  )
}

/* =============================================================
   WAITING ROOM
============================================================= */
function WaitingRoom({ battle, onBack }) {
  const { user: authUser } = useAuth()
  const playerName = resolvePlayerName(authUser)
  const waitingSoundRef = useRef(null)
  const [waitingSound] = useState(() =>
    waitingBattleSounds[
      Math.floor(Math.random() * waitingBattleSounds.length)
    ]
  )
  const [players, setPlayers] = useState([
    {
      name: playerName,
      role: battle.hostRole,
      status: 'READY',
      isHost: true,
    },
  ])
  const [copied, setCopied] = useState(false)
  const [launchPhase, setLaunchPhase] = useState('lobby')

  useEffect(() => {
    const audio = waitingSoundRef.current
    if (!audio) return undefined
    audio.volume = 0.25
    audio.play().catch(() => {})
    return () => {
      audio.pause()
      audio.currentTime = 0
    }
  }, [])

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(battle.battleCode)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
      }, 2000)
    } catch (error) {
      console.log('Could not copy battle code')
    }
  }

  const handleStartBattle = () => {
    const waitingAudio = waitingSoundRef.current
    if (waitingAudio) {
      waitingAudio.pause()
      waitingAudio.currentTime = 0
    }
    setLaunchPhase('countdown')
  }

  if (launchPhase !== 'lobby') {
    return (
      <BattleLaunch
        battle={battle}
        phase={launchPhase}
        onCountdownComplete={() => setLaunchPhase('briefing')}
        onBriefingComplete={() => setLaunchPhase('battle')}
        onBack={onBack}
      />
    )
  }

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#09090b',
        color: '#fff',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <audio
        ref={waitingSoundRef}
        src={waitingSound}
        loop
        preload="auto"
      />
      <div
        style={{
          flex: 1,
          minWidth: 0,
          width: '100%',
        }}
      >
        <main
          style={{
            padding: '12px 40px 50px 0',
            maxWidth: 'none',
            width: '100%',
            margin: 0,
            boxSizing: 'border-box',
          }}
        >
          <div
            className="waiting-room-layout"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.5fr)',
              gap: 0,
              alignItems: 'start',
            }}
          >
            <div
              style={{
                position: 'sticky',
                top: 35,
                height: 'calc(100vh - 85px)',
                minHeight: 520,
                overflow: 'hidden',
                borderRadius: 15,
                border: '1px solid rgba(255,255,255,0.08)',
                background: '#111114',
              }}
            >
              <video
                src="/video/battlewaiting%20room.mp4"
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            <div>
              {/* HEADER */}
              <div
                style={{
                  textAlign: 'center',
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontSize: 8,
                    color: '#86efac',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                  }}
                >
                  STUDY BATTLE LOBBY
                </span>
                <h1
                  style={{
                    margin: '8px 0 5px',
                    fontSize: 40,
                    fontWeight: 400,
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  {battle.battleName}
                </h1>
                <p
                  style={{
                    margin: 0,
                    color: 'rgba(255,255,255,0.35)',
                    fontSize: 11,
                  }}
                >
                  {battle.course}
                </p>
              </div>

              {/* BACK */}
              <button
                onClick={onBack}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'rgba(255,255,255,0.4)',
                  fontSize: 11,
                  cursor: 'pointer',
                  padding: 0,
                  marginBottom: 18,
                }}
              >
                ← Back to Study Battles
              </button>

              {/* CODE */}
              <div
                style={{
                  background: '#111114',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 15,
                  padding: 25,
                  textAlign: 'center',
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    fontSize: 8,
                    color: 'rgba(255,255,255,0.25)',
                    letterSpacing: '0.1em',
                    marginBottom: 9,
                  }}
                >
                  BATTLE CODE
                </div>
                <div
                  style={{
                    fontSize: 30,
                    fontFamily: 'monospace',
                    letterSpacing: '0.15em',
                    marginBottom: 12,
                  }}
                >
                  {battle.battleCode}
                </div>
                <button
                  onClick={handleCopyCode}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    color: 'rgba(255,255,255,0.6)',
                    border: '1px solid rgba(255,255,255,0.07)',
                    borderRadius: 7,
                    padding: '8px 14px',
                    fontSize: 9,
                    cursor: 'pointer',
                  }}
                >
                  {copied ? '✓ Code Copied' : 'Copy Battle Code'}
                </button>
              </div>

              {/* TWO COLUMNS */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 340px',
                  gap: 20,
                }}
              >
                {/* PLAYERS */}
                <div
                  style={{
                    background: '#111114',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 15,
                    padding: 24,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 20,
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          margin: 0,
                          fontSize: 14,
                          fontWeight: 600,
                        }}
                      >
                        Players
                      </h3>
                      <p
                        style={{
                          margin: '4px 0 0',
                          fontSize: 9,
                          color: 'rgba(255,255,255,0.3)',
                        }}
                      >
                        Waiting for participants
                      </p>
                    </div>
                    <span
                      style={{
                        fontFamily: 'monospace',
                        fontSize: 11,
                        color: 'rgba(255,255,255,0.4)',
                      }}
                    >
                      {players.length}/{battle.capacity}
                    </span>
                  </div>

                  {players.map((player, index) => (
                    <div
                      key={index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: 14,
                        background: 'rgba(255,255,255,0.025)',
                        border: '1px solid rgba(255,255,255,0.04)',
                        borderRadius: 10,
                        marginBottom: 9,
                      }}
                    >
                      <div
                        style={{
                          width: 37,
                          height: 37,
                          borderRadius: '50%',
                          background: '#fff',
                          color: '#000',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 10,
                          fontWeight: 700,
                        }}
                      >
                        YO
                      </div>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 600,
                          }}
                        >
                          {player.name}
                        </div>
                        <div
                          style={{
                            marginTop: 3,
                            fontSize: 8,
                            color: '#86efac',
                          }}
                        >
                          {player.role} • {player.status}
                        </div>
                      </div>
                      {player.isHost && (
                        <span
                          style={{
                            fontSize: 8,
                            color: 'rgba(255,255,255,0.3)',
                          }}
                        >
                          HOST
                        </span>
                      )}
                    </div>
                  ))}

                  {/* EMPTY SLOTS */}
                  {Array.from({
                    length: Math.min(
                      battle.capacity - players.length,
                      5
                    ),
                  }).map((_, index) => (
                    <div
                      key={`empty-${index}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: 14,
                        borderBottom:
                          '1px solid rgba(255,255,255,0.025)',
                      }}
                    >
                      <div
                        style={{
                          width: 37,
                          height: 37,
                          borderRadius: '50%',
                          border:
                            '1px dashed rgba(255,255,255,0.1)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'rgba(255,255,255,0.2)',
                        }}
                      >
                        +
                      </div>
                      <span
                        style={{
                          fontSize: 9,
                          color: 'rgba(255,255,255,0.2)',
                        }}
                      >
                        Waiting for player...
                      </span>
                    </div>
                  ))}
                </div>

                {/* BATTLE SETTINGS */}
                <div
                  style={{
                    background: '#111114',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: 15,
                    padding: 24,
                  }}
                >
                  <h3
                    style={{
                      margin: '0 0 18px',
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    Battle Settings
                  </h3>
                  <WaitingDetail
                    label="COURSE"
                    value={battle.course}
                  />
                  <WaitingDetail
                    label="CAPACITY"
                    value={`${battle.capacity} players`}
                  />
                  <WaitingDetail
                    label="TIME / QUESTION"
                    value={`${battle.timePerQuestion} seconds`}
                  />
                  <WaitingDetail
                    label="QUESTIONS"
                    value={battle.numberOfQuestions}
                  />
                  <WaitingDetail
                    label="QUIZZES"
                    value={battle.numberOfQuizzes}
                  />
                  <WaitingDetail
                    label="HOST ROLE"
                    value={battle.hostRole}
                  />

                  {/* STATUS */}
                  <div
                    style={{
                      marginTop: 20,
                      padding: 13,
                      background: 'rgba(134,239,172,0.04)',
                      border:
                        '1px solid rgba(134,239,172,0.1)',
                      borderRadius: 9,
                      textAlign: 'center',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 8,
                        color: '#86efac',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                      }}
                    >
                      WAITING FOR PLAYERS
                    </div>
                  </div>

                  {/* START */}
                  <button
                    onClick={handleStartBattle}
                    style={{
                      width: '100%',
                      marginTop: 15,
                      background: '#fff',
                      color: '#000',
                      border: 'none',
                      borderRadius: 8,
                      padding: '12px',
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    Start Battle
                  </button>

                  <p
                    style={{
                      textAlign: 'center',
                      fontSize: 8,
                      color: 'rgba(255,255,255,0.22)',
                      lineHeight: 1.5,
                      margin: '10px 0 0',
                    }}
                  >
                    Starting the battle will begin the generated
                    questions for all participants.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

const briefingSlides = [
  {
    title: 'WELCOME, COMPETITORS.',
    text: '',
  },
  {
    title: '',
    text: 'You have entered a place where knowledge decides who rises, and who disappears into the shadows.',
  },
  {
    title: '',
    text: 'The rules are simple. Read carefully. Think wisely. But be warned. Time is watching.',
  },
  {
    title: '',
    text: 'No phones. No notes. Only your mind against the questions ahead.',
  },
  {
    title: '',
    text: 'Some will test your memory and your nerve. DON\'T let the clock CATCH you.',
  },
  {
    title: '',
    text: 'The leaderboard is waiting. The quiz starts... NOW',
  },
]

const briefingDurationMs = 34000
const briefingSlideDurationMs = briefingDurationMs / briefingSlides.length

function BattleLaunch({
  battle,
  phase,
  onCountdownComplete,
  onBriefingComplete,
  onBack,
}) {
  const countdownAudioRef = useRef(null)
  const briefingAudioRef = useRef(null)
  const onCountdownCompleteRef = useRef(onCountdownComplete)
  const onBriefingCompleteRef = useRef(onBriefingComplete)
  const [countdown, setCountdown] = useState(5)
  const [briefingSlide, setBriefingSlide] = useState(0)
  const [typedText, setTypedText] = useState('')

  useEffect(() => {
    onCountdownCompleteRef.current = onCountdownComplete
  }, [onCountdownComplete])

  useEffect(() => {
    onBriefingCompleteRef.current = onBriefingComplete
  }, [onBriefingComplete])

  useEffect(() => {
    if (phase === 'countdown' && countdown === 0) {
      onCountdownCompleteRef.current()
    }
  }, [countdown, phase])

  useEffect(() => {
    if (phase === 'briefing' && briefingSlide >= briefingSlides.length - 1) {
      onBriefingCompleteRef.current()
    }
  }, [briefingSlide, phase])

  useEffect(() => {
    if (phase !== 'countdown') return undefined
    const audio = countdownAudioRef.current
    if (audio) {
      audio.currentTime = 0
      audio.volume = 0.55
      audio.play().catch(() => {})
    }
    const timer = window.setInterval(() => {
      setCountdown((current) => {
        if (current <= 1) {
          window.clearInterval(timer)
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => {
      window.clearInterval(timer)
      if (audio) {
        audio.pause()
        audio.currentTime = 0
      }
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'briefing') return undefined
    const audio = briefingAudioRef.current
    if (audio) {
      audio.volume = 0.6
      audio.play().catch(() => {})
    }
    const timer = window.setInterval(() => {
      setBriefingSlide((current) => {
        if (current >= briefingSlides.length - 1) {
          window.clearInterval(timer)
          return current
        }
        return current + 1
      })
    }, briefingSlideDurationMs)
    return () => {
      window.clearInterval(timer)
      if (audio) {
        audio.pause()
        audio.currentTime = 0
      }
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'briefing') return undefined
    const slide = briefingSlides[briefingSlide]
    const content = slide.title || slide.text
    const characterIntervalMs = briefingSlideDurationMs / Math.max(content.length, 1)
    let characterIndex = 0
    const timer = window.setInterval(() => {
      characterIndex += 1
      setTypedText(content.slice(0, characterIndex))
      if (characterIndex >= content.length) {
        window.clearInterval(timer)
      }
    }, characterIntervalMs)
    return () => window.clearInterval(timer)
  }, [briefingSlide, phase])

  if (phase === 'battle') {
    return <BattleArena battle={battle} onBack={onBack} />
  }

  return (
    <main
      className="battle-arena"
      style={{
        minHeight: '100vh',
        boxSizing: 'border-box',
        display: 'grid',
        placeItems: 'center',
        padding: '48px 24px',
        background: 'radial-gradient(circle at center, #24202a 0%, #09090b 62%)',
        color: '#fff',
        textAlign: 'center',
      }}
    >
      <audio ref={countdownAudioRef} src="/sounds/pomodorotimer.mp3" preload="auto" />
      <audio
        ref={briefingAudioRef}
        src="/sounds/welcomeCompetitors.mp3"
        preload="auto"
      />

      {phase === 'countdown' ? (
        <section aria-live="assertive">
          <p
            style={{
              margin: '0 0 18px',
              color: '#f5c98b',
              fontFamily: '"Playwrite GB S", cursive',
              fontSize: 14,
              letterSpacing: '0.08em',
            }}
          >
            {battle.battleName}
          </p>
          <div
            style={{
              fontFamily: '"Cookie", cursive',
              fontSize: 'clamp(10rem, 28vw, 20rem)',
              fontWeight: 400,
              lineHeight: 0.8,
              color: '#f5c98b',
            }}
          >
            {countdown}
          </div>
          <p
            style={{
              margin: '28px 0 0',
              color: 'rgba(255,255,255,0.58)',
              fontFamily: '"Playwrite GB S", cursive',
              fontSize: 13,
            }}
          >
            Prepare yourself
          </p>
        </section>
      ) : (
        <section
          style={{
            width: 'min(780px, 100%)',
            animation: 'battle-briefing-in 900ms ease both',
          }}
        >
          <p
            style={{
              margin: '0 0 20px',
              color: '#f5c98b',
              fontFamily: '"Playwrite GB S", cursive',
              fontSize: 13,
              letterSpacing: '0.12em',
            }}
          >
            {battle.course} / BATTLE BRIEFING
          </p>

          <div
            style={{
              minHeight: 'clamp(220px, 30vh, 320px)',
              display: 'grid',
              placeItems: 'center',
              color: 'rgba(255,255,255,0.78)',
              fontFamily: '"Playwrite GB S", cursive',
              fontSize: 'clamp(14px, 2vw, 18px)',
              lineHeight: 1.75,
            }}
          >
            <article
              key={briefingSlide}
              style={{
                animation: 'battle-briefing-slide-in 500ms ease both',
                textAlign: 'left',
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
              }}
            >
              {briefingSlides[briefingSlide].title && (
                <h1
                  style={{
                    margin: 0,
                    fontFamily: '"Cookie", cursive',
                    fontSize: 'clamp(4.5rem, 11vw, 8rem)',
                    fontWeight: 400,
                    lineHeight: 0.9,
                    color: '#fff7e8',
                  }}
                >
                  {typedText}
                </h1>
              )}
              {briefingSlides[briefingSlide].text && (
                <p style={{ margin: 0 }}>
                  {typedText}
                </p>
              )}
            </article>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 12,
              marginTop: 34,
            }}
          >
            <button
              onClick={onBack}
              style={{
                border: '1px solid rgba(245,201,139,0.55)',
                borderRadius: 8,
                padding: '11px 20px',
                background: 'rgba(245,201,139,0.1)',
                color: '#f5c98b',
                fontFamily: '"Playwrite GB S", cursive',
                cursor: 'pointer',
              }}
            >
              Return to Study Battles
            </button>
            <button
              onClick={() => onBriefingCompleteRef.current()}
              style={{
                border: '1px solid rgba(255,255,255,0.24)',
                borderRadius: 8,
                padding: '11px 20px',
                background: 'rgba(255,255,255,0.08)',
                color: 'rgba(255,255,255,0.82)',
                fontFamily: '"Playwrite GB S", cursive',
                cursor: 'pointer',
              }}
            >
              Skip
            </button>
          </div>
        </section>
      )}
    </main>
  )
}

const arenaQuestions = [
  {
    text: 'What is the main goal of\nArtificial Intelligence (AI)?',
    options: {
      A: 'To make computers faster',
      B: 'To enable machines to perform tasks that normally require human intelligence',
      C: 'To increase internet speed',
      D: 'To store more data',
    },
    correctOption: 'B',
    correctAnswer: 'To enable machines to perform tasks that normally require human intelligence',
    explanation: 'AI allows computers and machines to perform tasks such as learning, reasoning, recognizing speech, understanding images, and making decisions.',
  },
  {
    text: 'Which type of AI learns from data to make predictions or decisions without being explicitly programmed for every task?',
    options: {
      A: 'Machine Learning',
      B: 'Computer Networking',
      C: 'Database Management',
      D: 'Cybersecurity',
    },
    correctOption: 'A',
    correctAnswer: 'Machine Learning',
    explanation: 'Machine Learning is a branch of AI where computers learn patterns from data and use those patterns to make predictions or decisions.',
  },
  {
    text: 'Which of the following is an example\nof Generative AI?',
    options: {
      A: 'A calculator adding numbers',
      B: 'A system that only sorts files alphabetically',
      C: 'An AI that creates a new image from a text description',
      D: 'A computer mouse',
    },
    correctOption: 'C',
    correctAnswer: 'An AI that creates a new image from a text description',
    explanation: 'Generative AI creates new content such as text, images, music, video, or code based on information it has learned.',
  },
]

function AnswerExplanationCard({ questionNumber, totalQuestions, correctOption, correctAnswer, explanation, reviewTimeLeft }) {
  return (
    <section
      aria-live="polite"
      style={{
        width: '100%',
        maxWidth: 570,
        minHeight: 640,
        boxSizing: 'border-box',
        padding: '34px 36px 30px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'radial-gradient(ellipse at 50% 40%, #202020 0%, #181818 48%, #121212 100%)',
        border: '1px solid #353535',
        borderRadius: 20,
        color: '#f5f5f5',
        animation: 'battle-briefing-slide-in 500ms ease both',
      }}
    >
      <p style={{ margin: '0 0 18px', color: '#f04d43', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
        Time is up
      </p>
      <p style={{ margin: '0 0 32px', color: '#e4e4e4', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '2px' }}>
        QUESTION {questionNumber} OF {totalQuestions} ANSWER
      </p>
      <div style={{ padding: '24px 22px', border: '1px solid rgba(32, 230, 122, 0.5)', borderRadius: 11, background: 'rgba(32, 230, 122, 0.08)' }}>
        <div style={{ color: '#20e67a', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Correct answer
        </div>
        <div style={{ marginTop: 10, color: '#fff', fontFamily: 'Arial, sans-serif', fontSize: 22, fontWeight: 600, lineHeight: 1.35 }}>
          {correctOption}. {correctAnswer}
        </div>
      </div>
      <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        <div style={{ color: '#c8c8c8', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
          Explanation
        </div>
        <p style={{ margin: '12px 0 0', color: 'rgba(255,255,255,0.78)', fontFamily: 'Arial, sans-serif', fontSize: 16, lineHeight: 1.65 }}>
          {explanation}
        </p>
      </div>
      <div style={{ marginTop: 28, color: '#f5c98b', fontFamily: 'Georgia, serif', fontSize: 24, textAlign: 'center' }}>
        {questionNumber < totalQuestions
          ? `Next question in ${reviewTimeLeft}s`
          : `Battle complete in ${reviewTimeLeft}s`}
      </div>
    </section>
  )
}

function BattleCompleteCard({ onBack, scoreStats, resultSaveStatus, resultSaveError, onRetry }) {
  return (
    <section
      style={{
        width: '100%',
        maxWidth: 570,
        minHeight: 640,
        boxSizing: 'border-box',
        padding: '34px 36px 30px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'radial-gradient(ellipse at 50% 40%, #202020 0%, #181818 48%, #121212 100%)',
        border: '1px solid #353535',
        borderRadius: 20,
        color: '#f5f5f5',
        textAlign: 'center',
      }}
    >
      <div style={{ color: '#20e67a', fontFamily: 'Arial, sans-serif', fontSize: 13, fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>
        Battle complete
      </div>
      <h2 style={{ margin: '20px 0 14px', fontFamily: '"Cookie", cursive', fontSize: 72, fontWeight: 400 }}>
        Well played.
      </h2>
      <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontFamily: 'Arial, sans-serif', fontSize: 16, lineHeight: 1.6 }}>
        You answered {scoreStats.correct} of {scoreStats.answered} questions correctly and earned {scoreStats.xp} XP.
      </p>
      {resultSaveStatus === 'saving' && (
        <p role="status" style={{ margin: '18px 0 0', color: '#c4b5fd', fontSize: 12 }}>Saving your battle result...</p>
      )}
      {resultSaveStatus === 'saved' && (
        <p role="status" style={{ margin: '18px 0 0', color: '#86efac', fontSize: 12 }}>Your result and XP have been added to Activity &amp; Metrics.</p>
      )}
      {resultSaveStatus === 'error' && (
        <div style={{ marginTop: 18 }}>
          <p role="alert" style={{ margin: '0 0 10px', color: '#fca5a5', fontSize: 12 }}>{resultSaveError}</p>
          <button type="button" onClick={onRetry} style={{ ...arenaButtonStyle, padding: '9px 14px' }}>Retry saving result</button>
        </div>
      )}
      <button onClick={onBack} disabled={resultSaveStatus === 'saving'} style={{ ...arenaButtonStyle, marginTop: 32, opacity: resultSaveStatus === 'saving' ? 0.6 : 1 }}>
        Return to Study Battles
      </button>
    </section>
  )
}

function BattleArena({ battle, onBack }) {
  const { user: authUser } = useAuth()
  const playerName = resolvePlayerName(authUser)
  const playerInitials = getPlayerInitials(playerName)
  const playerRole = String(authUser?.role || 'Student').toUpperCase()
  const [questionIndex, setQuestionIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(battle.timePerQuestion || 10)
  const [reviewTimeLeft, setReviewTimeLeft] = useState(10)
  const [answer, setAnswer] = useState(null)
  const [battlePhase, setBattlePhase] = useState('question')
  const hasAnsweredCurrentQuestion = useRef(false)
  const [scoreStats, setScoreStats] = useState({
    xp: 0,
    correct: 0,
    wrong: 0,
    answered: 0,
    streak: 0,
  })
  const [resultSaveStatus, setResultSaveStatus] = useState('idle')
  const [resultSaveError, setResultSaveError] = useState('')
  const [resultSaveAttempt, setResultSaveAttempt] = useState(0)
  const battleResultIdRef = useRef(null)
  const battleStartedAtRef = useRef(null)
  const timerAudioRef = useRef(null)
  const correctAudioRef = useRef(null)
  const wrongAudioRef = useRef(null)
  const timerTrackRef = useRef(null)

  const currentQuestion = arenaQuestions[questionIndex]
  const totalBattleSeconds = Number(battle.timePerQuestion || 10) * Number(battle.numberOfQuestions || arenaQuestions.length)
  const [battleTimeLeft, setBattleTimeLeft] = useState(totalBattleSeconds)
  const isReviewingAnswer = battlePhase === 'review'
  const battleComplete = battlePhase === 'complete'

  useEffect(() => {
    battleStartedAtRef.current = Date.now()
  }, [])

  useEffect(() => {
    if (!battleComplete) return undefined

    if (!battleResultIdRef.current) {
      battleResultIdRef.current = window.crypto.randomUUID()
    }
    let active = true

    api.post('/student/activity-metrics/battle-results', {
      client_result_id: battleResultIdRef.current,
      battle_name: battle.battleName || 'Study Battle',
      course: battle.course || '',
      questions_answered: scoreStats.answered,
      correct_answers: scoreStats.correct,
      duration_seconds: Math.min(86400, Math.max(0, Math.floor((Date.now() - battleStartedAtRef.current) / 1000))),
    }).then(response => {
      if (response.error) throw new Error(response.message || 'Could not save your battle result.');
      if (active) {
        setResultSaveStatus('saved')
        window.dispatchEvent(new Event('mindbridge:activity-updated'))
      }
    }).catch(error => {
      if (active) {
        setResultSaveStatus('error')
        setResultSaveError(error.message || 'Could not save your battle result.')
      }
    })

    return () => {
      active = false
    }
  }, [battle, battleComplete, resultSaveAttempt, scoreStats.answered, scoreStats.correct])

  useEffect(() => {
    if (battleComplete) return undefined

    const timer = window.setInterval(() => {
      setBattleTimeLeft((current) => Math.max(0, current - 1))
    }, 1000)

    return () => window.clearInterval(timer)
  }, [battleComplete])

  useEffect(() => () => {
    ;[timerAudioRef, correctAudioRef, wrongAudioRef].forEach((audioRef) => {
      audioRef.current?.pause()
      audioRef.current = null
    })
  }, [])

  useEffect(() => {
    const timerAudio = timerAudioRef.current
    if (!timerAudio) return undefined

    timerTrackRef.current = Math.random() < 0.5 ? 1 : 2
    timerAudio.src = `/sounds/battlequiztimer${timerTrackRef.current}.mp3`
    timerAudio.load()

    return undefined
  }, [])

  useEffect(() => {
    const timerAudio = timerAudioRef.current
    const correctAudio = correctAudioRef.current
    const wrongAudio = wrongAudioRef.current

    if (!timerAudio || !correctAudio || !wrongAudio) return undefined

    const playAudio = (audio) => {
      audio.currentTime = 0
      audio.play().catch(() => {})
    }

    if (battleComplete) {
      timerAudio.pause()
      correctAudio.pause()
      wrongAudio.pause()
      return undefined
    }

    if (battlePhase === 'question') {
      correctAudio.pause()
      wrongAudio.pause()
      timerAudio.play().catch(() => {})
    } else if (battlePhase === 'review') {
      timerAudio.pause()
      playAudio(answer === null ? wrongAudio : answer === currentQuestion.correctOption ? correctAudio : wrongAudio)
    }

    return undefined
  }, [answer, battleComplete, battlePhase, currentQuestion.correctOption, questionIndex])

  useEffect(() => {
    if (battleTimeLeft > 0) return

    timerAudioRef.current?.pause()
    correctAudioRef.current?.pause()
    wrongAudioRef.current?.pause()
  }, [battleTimeLeft])

  // Question Phase Countdown Timer
  useEffect(() => {
    if (battlePhase !== 'question') return undefined
    const timer = window.setInterval(() => {
      setTimeLeft((current) => {
        if (current <= 1 && !hasAnsweredCurrentQuestion.current) {
          window.clearInterval(timer)
          hasAnsweredCurrentQuestion.current = true
          setScoreStats((currentStats) => ({
            ...currentStats,
            wrong: currentStats.wrong + 1,
            answered: Math.min(currentStats.answered + 1, arenaQuestions.length),
            streak: 0,
          }))
          setReviewTimeLeft(10)
          setBattlePhase('review')
          return 0
        }
        return current - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [battlePhase])

  // Answer / Review Phase Countdown Timer (10 seconds)
  useEffect(() => {
    if (battlePhase !== 'review') return undefined
    const timer = window.setInterval(() => {
      setReviewTimeLeft((current) => {
        return current > 0 ? current - 1 : 0
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [battlePhase])

  useEffect(() => {
    if (battlePhase !== 'review' || reviewTimeLeft !== 0) return

    const transitionTimer = window.setTimeout(() => {
      if (questionIndex < arenaQuestions.length - 1) {
        setQuestionIndex((currentIndex) => currentIndex + 1)
        setTimeLeft(battle.timePerQuestion || 10)
        setAnswer(null)
        hasAnsweredCurrentQuestion.current = false
        setReviewTimeLeft(10)
        setBattlePhase('question')
      } else {
        setResultSaveStatus('saving')
        setResultSaveError('')
        setBattlePhase('complete')
      }
    }, 0)

    return () => window.clearTimeout(transitionTimer)
  }, [battle.timePerQuestion, battlePhase, questionIndex, reviewTimeLeft])

  // Triggers answer select -> immediate transition to 10s review phase
  const handleSelectAnswer = (selectedOption) => {
    if (battlePhase !== 'question' || hasAnsweredCurrentQuestion.current) return

    hasAnsweredCurrentQuestion.current = true
    const isCorrect = selectedOption === currentQuestion.correctOption
    setScoreStats((currentStats) => ({
      xp: currentStats.xp + (isCorrect ? 20 : 0),
      correct: currentStats.correct + (isCorrect ? 1 : 0),
      wrong: currentStats.wrong + (isCorrect ? 0 : 1),
      answered: Math.min(currentStats.answered + 1, arenaQuestions.length),
      streak: isCorrect ? currentStats.streak + 1 : 0,
    }))
    setAnswer(selectedOption)
    setReviewTimeLeft(10)
    setBattlePhase('review')
  }

  return (
    <main
      style={{
        minHeight: '100vh',
        boxSizing: 'border-box',
        padding: '28px 24px 24px',
        background: 'radial-gradient(circle at 50% 42%, #191919 0%, #0b0b0b 58%, #050505 100%)',
        color: '#fff',
        fontFamily: '"Playwrite GB S", cursive',
      }}
    >
      <audio ref={timerAudioRef} loop preload="auto" aria-hidden="true" style={{ display: 'none' }} />
      <audio ref={correctAudioRef} src="/sounds/correctAnswer.mp3" preload="auto" aria-hidden="true" style={{ display: 'none' }} />
      <audio ref={wrongAudioRef} src="/sounds/wrongAnswer.mp3" preload="auto" aria-hidden="true" style={{ display: 'none' }} />
      <div
        style={{
          maxWidth: 1350,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '295px minmax(500px, 1fr) 275px',
          gap: 18,
          alignItems: 'start',
        }}
      >
        <header style={{ gridColumn: '1 / -1', position: 'relative' }}>
          <p style={{ display: 'inline-block', margin: 0, padding: '5px 12px', borderRadius: 20, background: 'rgba(255,255,255,0.08)', fontSize: 9, letterSpacing: '0.12em', color: '#fff' }}>
            LIVE MATCH: {battle.course.toUpperCase()}
          </p>
          <h1 style={{ margin: '8px 0 0', fontFamily: '"Cookie", cursive', fontSize: 48, fontWeight: 400, lineHeight: 1 }}>
            {battle.battleName || 'Study Battle'}
          </h1>
          <div style={{ position: 'absolute', right: 0, top: 22, display: 'flex', alignItems: 'center', gap: 10, padding: '9px 14px', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 10, color: '#ddd', fontFamily: 'serif', fontSize: 13 }}>
            <span style={{ fontFamily: 'sans-serif', fontSize: 16 }}>◷</span> {formatBattleDuration(battleTimeLeft)}
          </div>
        </header>

        <ArenaPanel title="YOUR PROFILE">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
            <div style={{ ...avatarStyle, width: 76, height: 76, borderRadius: '50%', background: 'linear-gradient(135deg, #0e2633, #050505)', color: '#fff', border: '1px solid #555' }}>{playerInitials}</div>
            <div>
              <div style={{ fontSize: 20 }}>{playerName}</div>
              <small style={{ color: '#777', fontSize: 10 }}>{playerRole} PROFILE</small>
            </div>
          </div>
          <div style={{ padding: '24px 0 0' }}>
            <div style={{ color: '#c8c8c8', fontSize: 13, letterSpacing: '0.1em' }}>YOUR SCORE</div>
            <div style={{ marginTop: 4, fontFamily: 'serif', fontSize: 38 }}>{scoreStats.xp} <small style={{ fontFamily: 'sans-serif', fontSize: 15, color: '#888' }}>XP</small></div>
          </div>
          <div style={{ display: 'grid', gap: 12, padding: '14px 0', fontSize: 13, color: '#aaa' }}>
            <span><b style={{ color: '#20e67a', marginRight: 10 }}>✓</b> Correct Answers <strong style={{ float: 'right', color: '#fff' }}>{scoreStats.correct}</strong></span>
            <span><b style={{ color: '#f04d43', marginRight: 10 }}>×</b> Wrong Answers <strong style={{ float: 'right', color: '#fff' }}>{scoreStats.wrong}</strong></span>
            <span><b style={{ color: '#5cc7ff', marginRight: 10 }}>?</b> Questions Answered <strong style={{ float: 'right', color: '#fff' }}>{scoreStats.answered}/{arenaQuestions.length}</strong></span>
          </div>
          <div style={{ paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
            <div style={{ color: '#aaa', fontSize: 9, letterSpacing: '0.1em' }}>CURRENT STREAK</div>
            <div style={{ marginTop: 8, textAlign: 'center', fontSize: 42 }}>🔥 {scoreStats.streak}</div>
            <div style={{ textAlign: 'center', color: '#aaa', fontSize: 12 }}>Questions</div>
            <div style={{ margin: '8px auto 0', width: 'fit-content', padding: '3px 8px', border: '1px solid #8d6500', borderRadius: 4, color: '#ffc42e', fontSize: 9 }}>Great going!</div>
          </div>
        </ArenaPanel>

        <section
          style={{
            width: '100%',
            maxWidth: 570,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div style={{ width: '100%', maxWidth: 570, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ flex: 1, height: 11, overflow: 'hidden', borderRadius: 99, background: '#202020' }}>
              <div
                style={{
                  width: `${
                    isReviewingAnswer
                      ? (reviewTimeLeft / 10) * 100
                      : (timeLeft / (battle.timePerQuestion || 10)) * 100
                  }%`,
                  height: '100%',
                  borderRadius: 99,
                  background: isReviewingAnswer ? '#20e67a' : '#f3f3f3',
                  transition: 'width 1s linear',
                }}
              />
            </div>
            <span style={{ minWidth: 24, fontFamily: 'serif', fontSize: 16 }}>
              {isReviewingAnswer && !battleComplete ? `${reviewTimeLeft}s` : `${timeLeft}s`}
            </span>
          </div>

          {battlePhase === 'question' ? (
            <QuestionCard
              key={currentQuestion.text}
              question={currentQuestion.text}
              questionNumber={questionIndex + 1}
              totalQuestions={arenaQuestions.length}
              options={currentQuestion.options}
              timeLeft={timeLeft}
              maxTime={battle.timePerQuestion || 10}
              onAnswer={handleSelectAnswer}
            />
          ) : battleComplete ? (
            <BattleCompleteCard
              onBack={onBack}
              scoreStats={scoreStats}
              resultSaveStatus={resultSaveStatus}
              resultSaveError={resultSaveError}
              onRetry={() => {
                setResultSaveStatus('saving')
                setResultSaveError('')
                setResultSaveAttempt(attempt => attempt + 1)
              }}
            />
          ) : (
            <AnswerExplanationCard
              questionNumber={questionIndex + 1}
              totalQuestions={arenaQuestions.length}
              correctOption={currentQuestion.correctOption}
              correctAnswer={currentQuestion.correctAnswer}
              explanation={currentQuestion.explanation}
              reviewTimeLeft={reviewTimeLeft}
            />
          )}
        </section>

        <div>
          <ArenaPanel title="REAL-TIME RANK">
            {[
              { name: playerName, xp: scoreStats.xp },
              { name: 'Sarah Jenkins', xp: 0 },
              { name: 'Leo Valenti', xp: 0 },
              { name: 'Maria Ross', xp: 0 },
              { name: 'Keiji Satou', xp: 0 },
            ]
              .sort((firstPlayer, secondPlayer) => secondPlayer.xp - firstPlayer.xp)
              .map((player, index) => (
              <div key={player.name} style={{ padding: '13px 0', borderBottom: '1px solid rgba(255,255,255,0.07)', color: index < 3 ? '#ddd' : '#666', fontSize: 12 }}>
                {index + 1}  {player.name.padEnd(20, ' ')} {player.xp}
              </div>
            ))}
          </ArenaPanel>
          <ArenaPanel title="EARN MORE POINTS">
            <div style={{ display: 'grid', gap: 14, fontSize: 9, color: '#ddd' }}>
              <span>1 Correct Answer <b style={{ float: 'right', color: '#20e67a' }}>+20 pts</b></span>
              <span>Streak Bonus (5) <b style={{ float: 'right', color: '#ffc42e' }}>+10 pts</b></span>
            </div>
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
              <div style={{ color: '#777', fontSize: 9, letterSpacing: '0.1em' }}>TOTAL POINTS</div>
              <div style={{ marginTop: 4, fontFamily: '"Cookie", cursive', fontSize: 34 }}>30 <small style={{ fontFamily: '"Playwrite GB S", cursive', fontSize: 9, color: '#888' }}>XP</small></div>
            </div>
          </ArenaPanel>
        </div>
      </div>

      <button onClick={onBack} style={{ ...arenaButtonStyle, display: 'block', margin: '32px auto 0' }}>
        Return to Study Battles
      </button>
    </main>
  )
}

function ArenaPanel({ title, children, style = {} }) {
  return (
    <section style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: 19, padding: 25, background: 'linear-gradient(135deg, #191919, #0a0a0a)', ...style }}>
      <h2 style={{ margin: '0 0 16px', fontSize: 13, letterSpacing: '0.14em', color: '#c8c8c8', fontWeight: 400 }}>{title}</h2>
      {children}
    </section>
  )
}

function formatBattleDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

const arenaRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '13px 0',
  borderBottom: '1px solid rgba(255,255,255,0.07)',
}

const avatarStyle = {
  width: 36,
  height: 36,
  borderRadius: 7,
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  fontSize: 9,
  fontWeight: 700,
}

const arenaButtonStyle = {
  border: '1px solid rgba(245,201,139,0.55)',
  borderRadius: 8,
  padding: '11px 20px',
  background: 'rgba(245,201,139,0.1)',
  color: '#f5c98b',
  fontFamily: '"Playwrite GB S", cursive',
  cursor: 'pointer',
}

/* =============================================================
   WAITING DETAIL
============================================================= */
function WaitingDetail({ label, value }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: 15,
        padding: '11px 0',
        borderBottom: '1px solid rgba(255,255,255,0.04)',
      }}
    >
      <span
        style={{
          fontSize: 8,
          color: 'rgba(255,255,255,0.28)',
          letterSpacing: '0.05em',
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: 9,
          color: 'rgba(255,255,255,0.65)',
          textAlign: 'right',
        }}
      >
        {value}
      </span>
    </div>
  )
}

/* =============================================================
   INPUT STYLE
============================================================= */
const inputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  background: '#0b0b0e',
  color: '#fff',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 8,
  padding: '11px 12px',
  outline: 'none',
  fontSize: 11,
  fontFamily: "'Inter', sans-serif",
}
