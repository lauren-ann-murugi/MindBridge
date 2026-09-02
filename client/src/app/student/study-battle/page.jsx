


// 'use client'

// import { useState, useEffect } from 'react'
// import Sidebar from '@/components/common/Sidebar'
// import Topbar from '@/components/common/Topbar'

// export default function StudyBattle() {
//   const [selected, setSelected] = useState(null)
//   const [answered, setAnswered] = useState(false)
//   const [timeLeft, setTimeLeft] = useState(3)

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(t => (t > 0 ? t - 1 : 0))
//     }, 1000)
//     return () => clearInterval(timer)
//   }, [])

//   return (
//     <div style={{ display: 'flex', minHeight: '100vh', background: '#09090b', color: '#fff', fontFamily: "'Inter', sans-serif" }}>
//       {/* Shared Modular Navigation Sidebar */}
//       <Sidebar />
      
//       {/* CORE INTERACTION MAIN HUB BOUNDS AREA */}
//       <div style={{ marginLeft: 240, flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        
//         {/* Upper Platform Arena Topbar Metadata Subheader */}
//         <Topbar sidebarWidth={240} />
        
//         <div style={{ padding: '24px 40px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//           <div>
//             <span style={{ fontSize: 9, background: 'rgba(255,255,255,0.04)', padding: '4px 10px', borderRadius: 20, letterSpacing: '0.06em', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
//               LIVE MATCH: QUANTUM PHYSICS
//             </span>
//             <h1 style={{ margin: '6px 0 0', fontSize: 32, fontWeight: 400, fontFamily: "'Cormorant Garamond', serif" }}>
//               Arena <span style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)' }}>04</span>
//             </h1>
//           </div>
          
//           <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 8, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
//             <span>⏱</span> <span style={{ fontFamily: 'monospace' }}>12:05</span>
//           </div>
//         </div>

//         {/* Triple Column Layout Container Frame */}
//         <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 280px', gap: 40, padding: 40, overflow: 'hidden' }}>
          


//           {/* COLUMN 2: CENTER PIECE QUESTION DISPLAY ARENA INTERACTION AREA */}
//           <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
//             <div style={{ background: '#131316', border: '1px solid rgba(255,255,255,0.02)', borderRadius: 16, padding: '48px 40px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}>
              
//               <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em', textAlign: 'center', display: 'block', marginBottom: 16 }}>
//                 QUESTION 07 OF 20
//               </span>
              
//               <h2 style={{ margin: '0 0 40px', fontSize: 32, fontWeight: 400, textAlign: 'center', lineHeight: 1.4, fontFamily: "'Cormorant Garamond', serif", padding: '0 20px' }}>
//                 Which particle is responsible for the theoretical mechanism of the Higgs field?
//               </h2>

//               {/* Grid Option Layout Structure Frame */}
//               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
//                 <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 10, padding: 20, position: 'relative' }}>
//                   <span style={{ display: 'block', fontSize: 10, color: 'rgba(255,255,255,0.3)', marginBottom: 4 }}>Option A</span>
//                   <span style={{ fontSize: 14, fontWeight: 500 }}>The Gluon</span>
//                   <div style={{ position: 'absolute', bottom: -12, left: 12, background: '#1a1a22', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, padding: '2px 6px', fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>Leo V. Selecting...</div>
//                 </div>

//                 <div style={{ background: '#fff', color: '#000', borderRadius: 10, padding: 20 }}>
//                   <span style={{ display: 'block', fontSize: 10, color: 'rgba(0,0,0,0.4)', marginBottom: 4 }}>Option B</span>
//                   <span style={{ fontSize: 14, fontWeight: 600 }}>The Higgs Boson</span>
//                 </div>

//                 <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 10, padding: 20 }}>
//                   <span style={{ display: 'block', fontSize: 10, color: 'rgba(255,255,255,0.3)', marginBottom: 4 }}>Option C</span>
//                   <span style={{ fontSize: 14, fontWeight: 500 }}>The Photon</span>
//                 </div>

//                 <div style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: 10, padding: 20 }}>
//                   <span style={{ display: 'block', fontSize: 10, color: 'rgba(255,255,255,0.3)', marginBottom: 4 }}>Option D</span>
//                   <span style={{ fontSize: 14, fontWeight: 500 }}>The Muon</span>
//                 </div>
//               </div>

//               {/* Status Tooltip Marker Anchor */}
//               <div style={{ position: 'absolute', right: -24, top: '42%', background: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, padding: '4px 8px', fontSize: 9, color: 'rgba(255,255,255,0.5)', whiteSpace: 'nowrap' }}>
//                 Sarah J. Thinking...
//               </div>

//             </div>

//             {/* Bottom Global Timer Progress Bar Segment Footer */}
//             <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 24 }}>
//               <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 2, position: 'relative' }}>
//                 <div style={{ height: '100%', width: '30%', background: '#f87171', borderRadius: 2 }} />
//               </div>
//               <span style={{ fontSize: 12, fontFamily: 'monospace', color: 'rgba(255,255,255,0.6)' }}>3s</span>
//             </div>

//           </div>

//           {/* COLUMN 3: RIGHT PANEL STATISTICS MONITOR MATRIX */}
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
//             <div>
//               <h4 style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', margin: '0 0 16px' }}>REAL-TIME RANK</h4>
//               <div style={{ background: '#0b0b0e', border: '1px solid rgba(255,255,255,0.03)', borderRadius: 12, padding: '12px 4px' }}>
//                 {[
//                   { rank: 1, name: 'Alex Thorne', val: '840', desc: 'LEVEL 42 ARCHITECT TOTAL XP' },
//                   { rank: 2, name: 'Sarah Jenkins', val: '720' },
//                   { rank: 3, name: 'Leo Valenti', val: '510' },
//                   { rank: 4, name: 'Maria Ross', val: '495' },
//                   { rank: 5, name: 'Keiji Satou', val: '320' },
//                 ].map((item, idx) => (
//                   <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', background: item.rank === 1 ? 'rgba(255,255,255,0.01)' : 'transparent' }}>
//                     <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
//                       <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.2)', width: 10 }}>{item.rank}</span>
//                       <div>
//                         <span style={{ fontSize: 13, fontWeight: item.rank === 1 ? 500 : 400, color: item.rank === 1 ? '#fff' : 'rgba(255,255,255,0.6)' }}>{item.name}</span>
//                         {item.desc && <span style={{ display: 'block', fontSize: 8, color: 'rgba(255,255,255,0.25)', letterSpacing: '0.02em', marginTop: 2 }}>{item.desc}</span>}
//                       </div>
//                     </div>
//                     <span style={{ fontSize: 13, fontFamily: 'monospace', fontWeight: 500 }}>{item.val}</span>
//                   </div>
//                 ))}
//               </div>
//             </div>


//           </div>

//         </div>
//       </div>
//     </div>
//   )
// }



'use client'

import { useEffect, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import Sidebar from '@/components/common/Sidebar'
import Topbar from '@/components/common/Topbar'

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
      host: 'You',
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
    (battle) => battle.host === 'You'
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
          ? searchedBattles.filter((battle) => battle.host === 'You')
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
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div
        style={{
          flex: 1,
          minWidth: 0,
        }}
      >
        {/* TOPBAR */}
        <Topbar sidebarWidth={240} />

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
                gridTemplateColumns: 'repeat(4, 1fr)',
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
  const waitingSoundRef = useRef(null)
  const [waitingSound] = useState(() =>
    waitingBattleSounds[
      Math.floor(Math.random() * waitingBattleSounds.length)
    ]
  )

  const [players, setPlayers] = useState([
    {
      name: 'You',
      role: battle.hostRole,
      status: 'READY',
      isHost: true,
    },
  ])

  const [copied, setCopied] = useState(false)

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
      <Sidebar />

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
        <Topbar sidebarWidth={240} />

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