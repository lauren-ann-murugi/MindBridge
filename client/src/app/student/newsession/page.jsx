// src/app/student/newsession/page.jsx
// 'use client'

// import { useState } from 'react'
// import { useRouter } from 'next/navigation'
// import { Search, Users, Clock, Plus, Minus, ArrowRight, X } from 'lucide-react'

// export default function NewSessionPage() {
//   const router = useRouter()

//   // Form State
//   const [hostName, setHostName] = useState('Alex Chen')
//   const [teamRoomName, setTeamRoomName] = useState('')
//   const [courseSearch, setCourseSearch] = useState('')
//   const [capacity, setCapacity] = useState(10)
//   const [accessType, setAccessType] = useState('Link') // Listed, Link, Invite
  
//   // Pomodoro Engine States
//   const [focusMinutes, setFocusMinutes] = useState(25)
//   const [shortBreak, setShortBreak] = useState(5)
//   const [longBreak, setLongBreak] = useState(15)
//   const [cycles, setCycles] = useState(4)

//   // Calculate session estimator total time: (Focus + ShortBreak) * (Cycles - 1) + Focus + LongBreak
//   const totalMinutes = ((focusMinutes + shortBreak) * (cycles - 1)) + focusMinutes + longBreak
//   const hours = Math.floor(totalMinutes / 60)
//   const mins = totalMinutes % 60
//   const formattedDuration = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`

//   const handleStartSession = (e) => {
//     e.preventDefault()
//     if (!teamRoomName.trim()) {
//       alert('Please enter a Team Room Name.')
//       return
//     }

//     // Construct new session payload
//     const newSession = {
//       id: Date.now(),
//       title: teamRoomName,
//       host: hostName,
//       course: courseSearch || 'General Study',
//       capacity: capacity,
//       access: accessType,
//       duration: formattedDuration,
//       cycles: cycles,
//       focusMinutes: focusMinutes,
//       activeUsers: 1,
//       createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//     }

//     // Save to localStorage so Team Rooms view can retrieve and display it
//     try {
//       const existing = JSON.parse(localStorage.getItem('custom_study_sessions') || '[]')
//       localStorage.setItem('custom_study_sessions', JSON.stringify([newSession, ...existing]))
//     } catch (err) {
//       console.error('Failed to save session', err)
//     }

//     // Redirect back to team rooms
//     router.push('/student/team-rooms')
//   }

//   return (
//     <div className="flex flex-col h-screen w-full bg-[#07070a] text-white overflow-hidden font-sans select-none">
      
//       {/* Top Header */}
//       <header className="h-16 px-8 border-b border-white/[0.06] flex items-center justify-between shrink-0 bg-[#07070a] z-20">
//         <div>
//           <h1 className="font-serif text-2xl font-normal tracking-wide text-white m-0">
//             Launch Study Session
//           </h1>
//           <p className="text-white/40 text-[11px] m-0">
//             Configure your collaborative learning environment. Connect, focus, and synthesize.
//           </p>
//         </div>
//         <button 
//           onClick={() => router.back()}
//           className="text-white/40 hover:text-white bg-transparent border-0 cursor-pointer p-2"
//         >
//           <X size={20} />
//         </button>
//       </header>

//       {/* Main Content Area */}
//       <div className="flex-1 px-8 py-6 overflow-y-auto flex justify-center items-start">
//         <form onSubmit={handleStartSession} className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12">
          
//           {/* Left Column: Session Basics, Capacity, Who Can Join */}
//           <div className="lg:col-span-7 flex flex-col gap-6">
            
//             <div className="flex flex-col gap-4 bg-[#111116] border border-white/[0.08] rounded-2xl p-6">
//               <div className="flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-wider">
//                 <Users size={15} className="text-purple-400" /> Session Basics
//               </div>

//               <div className="grid grid-cols-2 gap-4">
//                 <div className="flex flex-col gap-1.5">
//                   <label className="text-xs text-white/60 font-medium">Host Name</label>
//                   <input
//                     type="text"
//                     value={hostName}
//                     onChange={(e) => setHostName(e.target.value)}
//                     className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white outline-none focus:border-purple-500/50 transition-all"
//                     required
//                   />
//                 </div>
//                 <div className="flex flex-col gap-1.5">
//                   <label className="text-xs text-white/60 font-medium">Course Search</label>
//                   <div className="relative">
//                     <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
//                     <input
//                       type="text"
//                       placeholder="Type course code or title..."
//                       value={courseSearch}
//                       onChange={(e) => setCourseSearch(e.target.value)}
//                       className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-all"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="flex flex-col gap-1.5 mt-2">
//                 <label className="text-xs text-white/60 font-medium">Team Room Name</label>
//                 <input
//                   type="text"
//                   placeholder="e.g., Midterm Prep Focus Group"
//                   value={teamRoomName}
//                   onChange={(e) => setTeamRoomName(e.target.value)}
//                   className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-all"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Capacity Selector */}
//             <div className="flex flex-col gap-3 bg-[#111116] border border-white/[0.08] rounded-2xl p-6">
//               <div className="flex justify-between items-center">
//                 <label className="text-xs font-semibold text-white/70 uppercase tracking-wider">Capacity</label>
//                 <span className="text-[11px] text-white/40">Max participants allowed</span>
//               </div>
//               <div className="grid grid-cols-5 gap-3">
//                 {[5, 10, 15, 20, 40].map((num) => (
//                   <button
//                     type="button"
//                     key={num}
//                     onClick={() => setCapacity(num)}
//                     className={`py-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
//                       capacity === num 
//                         ? 'bg-white text-black border-white shadow-lg shadow-white/10' 
//                         : 'bg-black/40 text-white/80 border-white/10 hover:border-white/30'
//                     }`}
//                   >
//                     {num}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Who Can Join */}
//             <div className="flex flex-col gap-3 bg-[#111116] border border-white/[0.08] rounded-2xl p-6">
//               <label className="text-xs font-semibold text-white/70 uppercase tracking-wider">Who Can Join</label>
//               <div className="grid grid-cols-3 gap-3">
//                 {[
//                   { id: 'Listed', title: 'Listed', desc: 'Anyone in the room can find and join from directory.' },
//                   { id: 'Link', title: 'Link Only', desc: 'Only people with the generated invite link can join.' },
//                   { id: 'Invite', title: 'Invite Only', desc: 'Host must manually invite participants from inside.' },
//                 ].map((item) => (
//                   <div
//                     key={item.id}
//                     onClick={() => setAccessType(item.id)}
//                     className={`p-4 rounded-xl border flex flex-col justify-between gap-3 cursor-pointer transition-all ${
//                       accessType === item.id 
//                         ? 'bg-purple-600/10 border-purple-500/60 shadow-lg shadow-purple-900/20' 
//                         : 'bg-black/40 border-white/10 hover:border-white/20'
//                     }`}
//                   >
//                     <div className="flex justify-between items-center">
//                       <span className="text-xs font-semibold text-white">{item.title}</span>
//                       <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${accessType === item.id ? 'border-purple-400 bg-purple-500' : 'border-white/30'}`}>
//                         {accessType === item.id && <div className="w-1.5 h-1.5 bg-black rounded-full" />}
//                       </div>
//                     </div>
//                     <p className="text-[11px] text-white/50 leading-relaxed m-0">{item.desc}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//           </div>

//           {/* Right Column: Pomodoro Engine & Session Estimator */}
//           <div className="lg:col-span-5 flex flex-col gap-6">
            
//             <div className="bg-[#111116] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-6">
              
//               <div className="flex justify-between items-center">
//                 <div className="flex items-center gap-2">
//                   <Clock size={16} className="text-purple-400" />
//                   <span className="text-xs font-semibold text-white uppercase tracking-wider">Pomodoro Engine</span>
//                 </div>
//                 <div className="bg-black/40 border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-2">
//                   <span className="text-[10px] text-white/40 uppercase">Session Total</span>
//                   <span className="text-xs font-bold text-white">{formattedDuration}</span>
//                 </div>
//               </div>

//               {/* Focus Minutes Slider */}
//               <div className="flex flex-col gap-2">
//                 <div className="flex justify-between text-xs">
//                   <span className="text-white/70 font-medium">Focus Minutes</span>
//                   <span className="text-purple-400 font-bold">{focusMinutes}m</span>
//                 </div>
//                 <input 
//                   type="range" 
//                   min="10" 
//                   max="60" 
//                   step="5"
//                   value={focusMinutes}
//                   onChange={(e) => setFocusMinutes(Number(e.target.value))}
//                   className="w-full accent-purple-500 cursor-pointer"
//                 />
//               </div>

//               {/* Short Break Slider */}
//               <div className="flex flex-col gap-2">
//                 <div className="flex justify-between text-xs">
//                   <span className="text-white/70 font-medium">Short Break</span>
//                   <span className="text-purple-400 font-bold">{shortBreak}m</span>
//                 </div>
//                 <input 
//                   type="range" 
//                   min="3" 
//                   max="15" 
//                   step="1"
//                   value={shortBreak}
//                   onChange={(e) => setShortBreak(Number(e.target.value))}
//                   className="w-full accent-purple-500 cursor-pointer"
//                 />
//               </div>

//               {/* Long Break Slider */}
//               <div className="flex flex-col gap-2">
//                 <div className="flex justify-between text-xs">
//                   <span className="text-white/70 font-medium">Long Break (After Cycles)</span>
//                   <span className="text-purple-400 font-bold">{longBreak}m</span>
//                 </div>
//                 <input 
//                   type="range" 
//                   min="10" 
//                   max="30" 
//                   step="5"
//                   value={longBreak}
//                   onChange={(e) => setLongBreak(Number(e.target.value))}
//                   className="w-full accent-purple-500 cursor-pointer"
//                 />
//               </div>

//               {/* Number of Cycles */}
//               <div className="flex items-center justify-between pt-4 border-t border-white/[0.06]">
//                 <div className="flex flex-col">
//                   <span className="text-xs font-medium text-white">Number of Cycles</span>
//                   <span className="text-[10px] text-white/40">Long break triggers after completion</span>
//                 </div>
//                 <div className="flex items-center gap-3 bg-black/40 border border-white/10 rounded-xl p-1">
//                   <button 
//                     type="button"
//                     onClick={() => setCycles(Math.max(1, cycles - 1))}
//                     className="w-7 h-7 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg text-white transition-all cursor-pointer"
//                   >
//                     <Minus size={13} />
//                   </button>
//                   <span className="text-xs font-bold text-white w-4 text-center">{cycles}</span>
//                   <button 
//                     type="button"
//                     onClick={() => setCycles(cycles + 1)}
//                     className="w-7 h-7 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg text-white transition-all cursor-pointer"
//                   >
//                     <Plus size={13} />
//                   </button>
//                 </div>
//               </div>

//             </div>

//             {/* Action Buttons */}
//             <div className="flex items-center gap-3">
//               <button 
//                 type="button"
//                 onClick={() => router.back()}
//                 className="flex-1 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-white transition-all cursor-pointer text-center"
//               >
//                 Cancel
//               </button>
//               <button 
//                 type="submit"
//                 className="flex-[2] py-3 bg-white hover:bg-white/90 text-black rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xl shadow-white/10"
//               >
//                 Start Session <ArrowRight size={15} />
//               </button>
//             </div>

//           </div>

//         </form>
//       </div>

//     </div>
//   )
// }



// 'use client'

// import { useState, useEffect } from 'react'
// import { useRouter } from 'next/navigation'
// import { Search, Users, Clock, Plus, Minus, ArrowRight, Check } from 'lucide-react'

// export default function NewSessionPage() {
//   const router = useRouter()

//   // Form State
//   const [hostName, setHostName] = useState('Alex Chen')
//   const [teamRoomName, setTeamRoomName] = useState('')
//   const [courseSearch, setCourseSearch] = useState('')
//   const [capacity, setCapacity] = useState(10)
//   const [accessType, setAccessType] = useState('Link') // Listed, Link, Invite
  
//   // Platform Users & Selected Participants State
//   const [platformUsers, setPlatformUsers] = useState([])
//   const [selectedParticipants, setSelectedParticipants] = useState([])
//   const [userSearchQuery, setUserSearchQuery] = useState('')

//   // Pomodoro Engine States
//   const [focusMinutes, setFocusMinutes] = useState(25)
//   const [shortBreak, setShortBreak] = useState(5)
//   const [longBreak, setLongBreak] = useState(15)
//   const [cycles, setCycles] = useState(4)

//   useEffect(() => {
//     // Load existing website users for participant selection
//     try {
//       const storedUsers = JSON.parse(localStorage.getItem('platform_users') || 'null')
//       if (storedUsers && storedUsers.length > 0) {
//         setPlatformUsers(storedUsers)
//       } else {
//         setPlatformUsers([
//           { id: 1, name: 'Sarah Jenkins', role: 'Student', email: 'sarah@mindbridge.edu' },
//           { id: 2, name: 'Marcus Vance', role: 'Student', email: 'marcus@mindbridge.edu' },
//           { id: 3, name: 'Elena Rostova', role: 'Student', email: 'elena@mindbridge.edu' },
//           { id: 4, name: 'David Kim', role: 'Student', email: 'david@mindbridge.edu' },
//           { id: 5, name: 'Amina Mohamed', role: 'Student', email: 'amina@mindbridge.edu' }
//         ])
//       }
//     } catch {
//       setPlatformUsers([])
//     }
//   }, [])

//   // Calculate session estimator total time: (Focus + ShortBreak) * (Cycles - 1) + Focus + LongBreak
//   const totalMinutes = ((focusMinutes + shortBreak) * (cycles - 1)) + focusMinutes + longBreak
//   const hours = Math.floor(totalMinutes / 60)
//   const mins = totalMinutes % 60
//   const formattedDuration = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`

//   const toggleParticipant = (user) => {
//     if (selectedParticipants.some(p => p.id === user.id)) {
//       setSelectedParticipants(selectedParticipants.filter(p => p.id !== user.id))
//     } else {
//       if (selectedParticipants.length >= capacity - 1) {
//         alert(`Cannot exceed session capacity of ${capacity} participants.`)
//         return
//       }
//       setSelectedParticipants([...selectedParticipants, user])
//     }
//   }

//   const handleStartSession = (e) => {
//     e.preventDefault()
//     if (!teamRoomName.trim()) {
//       alert('Please enter a Team Room Name.')
//       return
//     }

//     // Generate secure session link code
//     const inviteCode = Math.random().toString(36).substring(2, 8)
//     const sessionLink = `/student/team-rooms/join/${inviteCode}`

//     // Construct new session payload with access permissions and added participants
//     const newSession = {
//       id: Date.now(),
//       title: teamRoomName,
//       host: hostName,
//       course: courseSearch || 'General Study',
//       capacity: capacity,
//       access: accessType, // 'Listed', 'Link', or 'Invite'
//       link: sessionLink,
//       duration: formattedDuration,
//       cycles: cycles,
//       focusMinutes: focusMinutes,
//       participants: selectedParticipants,
//       pendingRequests: [],
//       activeUsers: selectedParticipants.length + 1,
//       createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
//     }

//     // Save to localStorage so Team Rooms view can retrieve and display it immediately
//     try {
//       const existing = JSON.parse(localStorage.getItem('custom_study_sessions') || '[]')
//       localStorage.setItem('custom_study_sessions', JSON.stringify([newSession, ...existing]))
//     } catch (err) {
//       console.error('Failed to save session', err)
//     }

//     // Redirect back to team rooms
//     router.push('/student/team-rooms')
//   }

//   const filteredUsers = platformUsers.filter(u => 
//     u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) || 
//     u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
//   )

//   return (
//     <div className="flex flex-col h-screen w-full bg-[#07070a] text-white overflow-hidden font-sans select-none">
      
//       {/* Top Header */}
//       <header className="h-16 px-8 border-b border-white/[0.06] flex items-center justify-between shrink-0 bg-[#07070a] z-20">
//         <div>
//           <h1 className="font-serif text-2xl font-normal tracking-wide text-white m-0">
//             Launch Study Session
//           </h1>
//           <p className="text-white/40 text-[11px] m-0">
//             Configure your collaborative learning environment. Connect, focus, and synthesize.
//           </p>
//         </div>
//       </header>

//       {/* Main Content Area */}
//       <div className="flex-1 px-8 py-4 overflow-hidden flex justify-center items-center">
//         <form onSubmit={handleStartSession} className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-5 h-full max-h-[calc(100vh-5rem)] pb-2">
          
//           {/* Left Column: Session Basics, Capacity, Who Can Join & Participant Picker */}
//           <div className="lg:col-span-7 flex flex-col gap-3 overflow-hidden">
            
//             <div className="flex flex-col gap-2 bg-[#111116] border border-white/[0.08] rounded-2xl p-3.5 shrink-0">
//               <div className="flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-wider">
//                 <Users size={14} className="text-purple-400" /> Session Basics
//               </div>

//               <div className="grid grid-cols-2 gap-2.5">
//                 <div className="flex flex-col gap-0.5">
//                   <label className="text-[11px] text-white/60 font-medium">Host Name</label>
//                   <input
//                     type="text"
//                     value={hostName}
//                     onChange={(e) => setHostName(e.target.value)}
//                     className="bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-purple-500/50 transition-all"
//                     required
//                   />
//                 </div>
//                 <div className="flex flex-col gap-0.5">
//                   <label className="text-[11px] text-white/60 font-medium">Course Search</label>
//                   <div className="relative">
//                     <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
//                     <input
//                       type="text"
//                       placeholder="Type course code or title..."
//                       value={courseSearch}
//                       onChange={(e) => setCourseSearch(e.target.value)}
//                       className="w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-all"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="flex flex-col gap-0.5">
//                 <label className="text-[11px] text-white/60 font-medium">Team Room Name</label>
//                 <input
//                   type="text"
//                   placeholder="e.g., Midterm Prep Focus Group"
//                   value={teamRoomName}
//                   onChange={(e) => setTeamRoomName(e.target.value)}
//                   className="bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-all"
//                   required
//                 />
//               </div>
//             </div>

//             {/* Capacity Selector & Who Can Join Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-3 shrink-0">
//               <div className="flex flex-col gap-1.5 bg-[#111116] border border-white/[0.08] rounded-2xl p-3.5">
//                 <div className="flex justify-between items-center">
//                   <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">Capacity</label>
//                   <span className="text-[10px] text-white/40">Max participants</span>
//                 </div>
//                 <div className="grid grid-cols-5 gap-1">
//                   {[5, 10, 15, 20, 40].map((num) => (
//                     <button
//                       type="button"
//                       key={num}
//                       onClick={() => setCapacity(num)}
//                       className={`py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
//                         capacity === num 
//                           ? 'bg-white text-black border-white shadow-md' 
//                           : 'bg-black/40 text-white/80 border-white/10 hover:border-white/30'
//                       }`}
//                     >
//                       {num}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Who Can Join Selector */}
//               <div className="flex flex-col gap-1.5 bg-[#111116] border border-white/[0.08] rounded-2xl p-3.5">
//                 <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">Who Can Join</label>
//                 <div className="grid grid-cols-3 gap-1">
//                   {[
//                     { id: 'Listed', title: 'Listed', desc: 'Direct public access.' },
//                     { id: 'Link', title: 'Link Only', desc: 'Secure URL.' },
//                     { id: 'Invite', title: 'Invite Only', desc: 'Host required.' },
//                   ].map((item) => (
//                     <div
//                       key={item.id}
//                       onClick={() => setAccessType(item.id)}
//                       className={`p-1.5 rounded-xl border flex flex-col justify-between gap-0.5 cursor-pointer transition-all ${
//                         accessType === item.id 
//                           ? 'bg-purple-600/10 border-purple-500/60' 
//                           : 'bg-black/40 border-white/10 hover:border-white/20'
//                       }`}
//                     >
//                       <div className="flex justify-between items-center">
//                         <span className="text-[10px] font-semibold text-white">{item.title}</span>
//                         <div className={`w-2.5 h-2.5 rounded-full border flex items-center justify-center ${accessType === item.id ? 'border-purple-400 bg-purple-500' : 'border-white/30'}`}>
//                           {accessType === item.id && <div className="w-1 h-1 bg-black rounded-full" />}
//                         </div>
//                       </div>
//                       <p className="text-[8px] text-white/50 leading-tight m-0 line-clamp-1">{item.desc}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             {/* Add Website Participants Section */}
//             <div className="flex flex-col gap-2 bg-[#111116] border border-white/[0.08] rounded-2xl p-3.5 flex-1 min-h-0">
//               <div className="flex justify-between items-center shrink-0">
//                 <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">
//                   Add Website Participants ({selectedParticipants.length} selected)
//                 </label>
//                 <input 
//                   type="text"
//                   placeholder="Search users..."
//                   value={userSearchQuery}
//                   onChange={(e) => setUserSearchQuery(e.target.value)}
//                   className="bg-black/40 border border-white/10 rounded-lg px-2.5 py-1 text-[11px] text-white placeholder-white/30 outline-none w-32"
//                 />
//               </div>
              
//               <div className="flex flex-col gap-1.5 overflow-y-auto pr-1 flex-1 custom-scrollbar">
//                 {filteredUsers.map(user => {
//                   const isSelected = selectedParticipants.some(p => p.id === user.id)
//                   return (
//                     <div 
//                       key={user.id}
//                       onClick={() => toggleParticipant(user)}
//                       className={`flex items-center justify-between px-3 py-1.5 rounded-xl border cursor-pointer transition-all shrink-0 ${
//                         isSelected ? 'bg-purple-600/20 border-purple-500/50 text-white' : 'bg-black/30 border-white/5 text-white/70 hover:border-white/20'
//                       }`}
//                     >
//                       <div className="flex items-center gap-2">
//                         <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 font-bold text-[10px] flex items-center justify-center">
//                           {user.name.charAt(0)}
//                         </div>
//                         <div className="flex flex-col">
//                           <span className="text-xs font-medium text-white">{user.name}</span>
//                           <span className="text-[9px] text-white/40">{user.email}</span>
//                         </div>
//                       </div>
//                       <div className={`w-4 h-4 rounded flex items-center justify-center border ${isSelected ? 'bg-purple-500 border-purple-400 text-black' : 'border-white/20'}`}>
//                         {isSelected && <Check size={11} strokeWidth={3} />}
//                       </div>
//                     </div>
//                   )
//                 })}
//               </div>
//             </div>

//           </div>

//           {/* Right Column: Pomodoro Engine & Session Estimator (Extended Height) */}
//           <div className="lg:col-span-5 flex flex-col gap-3 justify-between">
            
//             <div className="bg-[#111116] border border-white/[0.08] rounded-2xl p-5 flex flex-col justify-between flex-1">
              
//               <div className="flex justify-between items-center">
//                 <div className="flex items-center gap-2">
//                   <Clock size={16} className="text-purple-400" />
//                   <span className="text-xl font-semibold text-white uppercase tracking-wider">Pomodoro Engine</span>
//                 </div>
//                 <div className="bg-black/40 border border-white/10 px-3 py-1 rounded-xl flex items-center gap-2">
//                   <span className="text-[9px] text-white/40 uppercase">Total</span>
//                   <span className="text-xs font-bold text-white">{formattedDuration}</span>
//                 </div>
//               </div>

//               {/* Focus Minutes Slider */}
//               <div className="flex flex-col gap-1.5">
//                 <div className="flex justify-between text-xs">
//                   <span className="text-white/70 font-medium">Focus Minutes</span>
//                   <span className="text-purple-400 font-bold">{focusMinutes}m</span>
//                 </div>
//                 <input 
//                   type="range" 
//                   min="10" 
//                   max="60" 
//                   step="5"
//                   value={focusMinutes}
//                   onChange={(e) => setFocusMinutes(Number(e.target.value))}
//                   className="w-full accent-purple-500 cursor-pointer py-1"
//                 />
//               </div>

//               {/* Short Break Slider */}
//               <div className="flex flex-col gap-1.5">
//                 <div className="flex justify-between text-xs">
//                   <span className="text-white/70 font-medium">Short Break</span>
//                   <span className="text-purple-400 font-bold">{shortBreak}m</span>
//                 </div>
//                 <input 
//                   type="range" 
//                   min="3" 
//                   max="15" 
//                   step="1"
//                   value={shortBreak}
//                   onChange={(e) => setShortBreak(Number(e.target.value))}
//                   className="w-full accent-purple-500 cursor-pointer py-1"
//                 />
//               </div>

//               {/* Long Break Slider */}
//               <div className="flex flex-col gap-1.5">
//                 <div className="flex justify-between text-xs">
//                   <span className="text-white/70 font-medium">Long Break (After Cycles)</span>
//                   <span className="text-purple-400 font-bold">{longBreak}m</span>
//                 </div>
//                 <input 
//                   type="range" 
//                   min="10" 
//                   max="30" 
//                   step="5"
//                   value={longBreak}
//                   onChange={(e) => setLongBreak(Number(e.target.value))}
//                   className="w-full accent-purple-500 cursor-pointer py-1"
//                 />
//               </div>

//               {/* Number of Cycles */}
//               <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
//                 <div className="flex flex-col">
//                   <span className="text-xs font-medium text-white">Number of Cycles</span>
//                   <span className="text-[9px] text-white/40">Long break triggers after completion</span>
//                 </div>
//                 <div className="flex items-center gap-2.5 bg-black/40 border border-white/10 rounded-xl p-1.5">
//                   <button 
//                     type="button"
//                     onClick={() => setCycles(Math.max(1, cycles - 1))}
//                     className="w-6 h-6 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg text-white transition-all cursor-pointer"
//                   >
//                     <Minus size={12} />
//                   </button>
//                   <span className="text-xs font-bold text-white w-4 text-center">{cycles}</span>
//                   <button 
//                     type="button"
//                     onClick={() => setCycles(cycles + 1)}
//                     className="w-6 h-6 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg text-white transition-all cursor-pointer"
//                   >
//                     <Plus size={12} />
//                   </button>
//                 </div>
//               </div>

//             </div>

//             {/* Action Buttons */}
//             <div className="flex items-center gap-3 shrink-0">
//               <button 
//                 type="button"
//                 onClick={() => router.back()}
//                 className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-white transition-all cursor-pointer text-center"
//               >
//                 Cancel
//               </button>
//               <button 
//                 type="submit"
//                 className="flex-[2] py-2.5 bg-white hover:bg-white/90 text-black rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xl shadow-white/10"
//               >
//                 Start Session <ArrowRight size={14} />
//               </button>
//             </div>

//           </div>

//         </form>
//       </div>

//     </div>
//   )
// }




'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { Search, Users, Clock, Plus, Minus, ArrowRight, Check, Copy, Link as LinkIcon, X } from 'lucide-react'

export default function NewSessionPage() {
  const router = useRouter()
  const { user } = useAuth()

  // Form State
  const [hostName, setHostName] = useState('')
  const [teamRoomName, setTeamRoomName] = useState('')
  const [courseSearch, setCourseSearch] = useState('')
  const [capacity, setCapacity] = useState(10)
  const [accessType, setAccessType] = useState('Link') // Listed, Link, Invite

  // Platform Users & Selected Participants State
  const [platformUsers, setPlatformUsers] = useState([])
  const [selectedParticipants, setSelectedParticipants] = useState([])
  const [userSearchQuery, setUserSearchQuery] = useState('')

  // Pomodoro Engine States
  const [focusMinutes, setFocusMinutes] = useState(25)
  const [shortBreak, setShortBreak] = useState(5)
  const [longBreak, setLongBreak] = useState(15)
  const [cycles, setCycles] = useState(4)

  // NEW: Invite Link State
  const [inviteModal, setInviteModal] = useState({
    isOpen: false,
    link: '',
    session: null
  })
  const [linkCopied, setLinkCopied] = useState(false)

  useEffect(() => {
    if (user) {
      setHostName(
        user.full_name ||
        user.fullName ||
        user.name ||
        user.email ||
        'Student'
      )
    }

    // Load existing website users for participant selection
    try {
      const storedUsers = JSON.parse(localStorage.getItem('platform_users') || 'null')
      if (storedUsers && storedUsers.length > 0) {
        setPlatformUsers(storedUsers)
      } else {
        setPlatformUsers([
          { id: 1, name: 'Sarah Jenkins', role: 'Student', email: 'sarah@mindbridge.edu' },
          { id: 2, name: 'Marcus Vance', role: 'Student', email: 'marcus@mindbridge.edu' },
          { id: 3, name: 'Elena Rostova', role: 'Student', email: 'elena@mindbridge.edu' },
          { id: 4, name: 'David Kim', role: 'Student', email: 'david@mindbridge.edu' },
          { id: 5, name: 'Amina Mohamed', role: 'Student', email: 'amina@mindbridge.edu' }
        ])
      }
    } catch {
      setPlatformUsers([])
    }
  }, [user])

  // Calculate session estimator total time
  const totalMinutes = ((focusMinutes + shortBreak) * (cycles - 1)) + focusMinutes + longBreak
  const hours = Math.floor(totalMinutes / 60)
  const mins = totalMinutes % 60
  const formattedDuration = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`

  const toggleParticipant = (user) => {
    if (selectedParticipants.some(p => p.id === user.id)) {
      setSelectedParticipants(selectedParticipants.filter(p => p.id !== user.id))
    } else {
      if (selectedParticipants.length >= capacity - 1) {
        alert(`Cannot exceed session capacity of ${capacity} participants.`)
        return
      }
      setSelectedParticipants([...selectedParticipants, user])
    }
  }

  const handleStartSession = (e) => {
    e.preventDefault()

    if (!teamRoomName.trim()) {
      alert('Please enter a Team Room Name.')
      return
    }

    // Generate secure session link code
    const inviteCode = Math.random().toString(36).substring(2, 8)

    // NEW: Create the complete website URL
    const sessionLink =
      typeof window !== 'undefined'
        ? `${window.location.origin}/student/team-rooms/join/${inviteCode}`
        : `/student/team-rooms/join/${inviteCode}`

    const hostParticipant = {
      id: user?.id || user?.sub || user?.user_id || user?.identity || null,
      name: hostName,
      email: user?.email || '',
      isHost: true,
      joinedAt: new Date().toISOString(),
      status: 'waiting',
    }

    const waitingRoomSounds = [
      'waitingLord forgive me.mp3',
      'waitingasiandynasty.mp3',
      'waitingdeadweight.mp3',
      'waitinghorsehead.mp3',
      'waitingicecold.mp3',
      'waitingroom.mp3',
      'waitingsunrisesuprise.mp3',
    ]

    // Construct new session payload with access permissions and added participants
    const newSession = {
      id: Date.now(),
      title: teamRoomName,
      host: hostName,
      hostId: user?.id || user?.sub || user?.user_id || user?.identity || null,
      hostEmail: user?.email || '',
      hostParticipantId: hostParticipant.id,
      waitingRoomSound: waitingRoomSounds[Math.floor(Math.random() * waitingRoomSounds.length)],
      course: courseSearch || 'General Study',
      capacity: capacity,
      access: accessType,
      link: sessionLink,
      inviteCode: inviteCode,
      duration: formattedDuration,
      cycles: cycles,
      focusMinutes: focusMinutes,
      participants: [hostParticipant, ...selectedParticipants],
      pendingRequests: [],
      activeUsers: selectedParticipants.length + 1,
      sessionStarted: false,
      countdownStartedAt: null,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    // Save to localStorage so Team Rooms view can retrieve and display it immediately
    try {
      const existing = JSON.parse(
        localStorage.getItem('custom_study_sessions') || '[]'
      )

      const hostedRoomIds = JSON.parse(
        localStorage.getItem('mindbridge_hosted_room_ids') || '[]'
      )

      localStorage.setItem(
        'custom_study_sessions',
        JSON.stringify([newSession, ...existing])
      )
      localStorage.setItem(
        'mindbridge_hosted_room_ids',
        JSON.stringify([
          newSession.id,
          ...(Array.isArray(hostedRoomIds) ? hostedRoomIds : []),
        ])
      )
    } catch (err) {
      console.error('Failed to save session', err)
    }

    // NEW:
    // Invite Only → go directly to Team Rooms
if (accessType === 'Invite') {
  router.push('/student/team-rooms')
  return
}

// Listed / Link Only → show invitation link
setInviteModal({
  isOpen: true,
  link: sessionLink,
  session: newSession
})

setLinkCopied(false)}

  // NEW: Copy invitation link
  const handleCopyInviteLink = async () => {
    if (!inviteModal.link) return

    try {
      await navigator.clipboard.writeText(inviteModal.link)
      setLinkCopied(true)

      setTimeout(() => {
        setLinkCopied(false)
      }, 2000)
    } catch (err) {
      console.error('Failed to copy link:', err)

      // Fallback for browsers where clipboard API is unavailable
      try {
        const textarea = document.createElement('textarea')
        textarea.value = inviteModal.link
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)

        setLinkCopied(true)

        setTimeout(() => {
          setLinkCopied(false)
        }, 2000)
      } catch (fallbackError) {
        alert('Unable to copy the invitation link. Please copy it manually.')
      }
    }
  }

  // NEW: Enter the Team Room
  const handleEnterTeamRoom = () => {
    if (!inviteModal.session) return

    router.push(
      `/student/team-rooms/join/${inviteModal.session.inviteCode}`
    )
  }

  const filteredUsers = platformUsers.filter(u =>
    u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
  )

  return (
    <div className="flex flex-col h-screen w-full bg-[#07070a] text-white overflow-hidden font-sans select-none">

      {/* Top Header */}
      <header className="h-16 px-8 border-b border-white/[0.06] flex items-center justify-between shrink-0 bg-[#07070a] z-20">
        <div>
          <h1 className="font-serif text-2xl font-normal tracking-wide text-white m-0">
            Launch Study Session
          </h1>

          <p className="text-white/40 text-[11px] m-0">
            Configure your collaborative learning environment. Connect, focus, and synthesize.
          </p>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 px-8 py-4 overflow-hidden flex justify-center items-center">

        <form
          onSubmit={handleStartSession}
          className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-5 h-full max-h-[calc(100vh-5rem)] pb-2"
        >

          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col gap-3 overflow-hidden">

            {/* Session Basics */}
            <div className="flex flex-col gap-2 bg-[#111116] border border-white/[0.08] rounded-2xl p-3.5 shrink-0">

              <div className="flex items-center gap-2 text-xs font-semibold text-white/70 uppercase tracking-wider">
                <Users size={14} className="text-purple-400" />
                Session Basics
              </div>

              <div className="grid grid-cols-2 gap-2.5">

                <div className="flex flex-col gap-0.5">
                  <label className="text-[11px] text-white/60 font-medium">
                    Host Name
                  </label>

                  <input
                    type="text"
                    value={hostName}
                    onChange={(e) => setHostName(e.target.value)}
                    className="bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white outline-none focus:border-purple-500/50 transition-all"
                    required
                  />
                </div>

                <div className="flex flex-col gap-0.5">
                  <label className="text-[11px] text-white/60 font-medium">
                    Course Search
                  </label>

                  <div className="relative">
                    <Search
                      size={13}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30"
                    />

                    <input
                      type="text"
                      placeholder="Type course code or title..."
                      value={courseSearch}
                      onChange={(e) => setCourseSearch(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-all"
                    />
                  </div>
                </div>

              </div>

              <div className="flex flex-col gap-0.5">
                <label className="text-[11px] text-white/60 font-medium">
                  Team Room Name
                </label>

                <input
                  type="text"
                  placeholder="e.g., Midterm Prep Focus Group"
                  value={teamRoomName}
                  onChange={(e) => setTeamRoomName(e.target.value)}
                  className="bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-white/30 outline-none focus:border-purple-500/50 transition-all"
                  required
                />
              </div>

            </div>

            {/* Capacity Selector & Who Can Join Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 shrink-0">

              {/* Capacity */}
              <div className="flex flex-col gap-1.5 bg-[#111116] border border-white/[0.08] rounded-2xl p-3.5">

                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">
                    Capacity
                  </label>

                  <span className="text-[10px] text-white/40">
                    Max participants
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1">

                  {[5, 10, 15, 20, 40].map((num) => (
                    <button
                      type="button"
                      key={num}
                      onClick={() => setCapacity(num)}
                      className={`py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        capacity === num
                          ? 'bg-white text-black border-white shadow-md'
                          : 'bg-black/40 text-white/80 border-white/10 hover:border-white/30'
                      }`}
                    >
                      {num}
                    </button>
                  ))}

                </div>
              </div>

              {/* Who Can Join */}
              <div className="flex flex-col gap-1.5 bg-[#111116] border border-white/[0.08] rounded-2xl p-3.5">

                <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">
                  Who Can Join
                </label>

                <div className="grid grid-cols-3 gap-1">

                  {[
                    {
                      id: 'Listed',
                      title: 'Listed',
                      desc: 'Direct public access.'
                    },
                    {
                      id: 'Link',
                      title: 'Link Only',
                      desc: 'Secure URL.'
                    },
                    {
                      id: 'Invite',
                      title: 'Invite Only',
                      desc: 'Host required.'
                    }
                  ].map((item) => (

                    <div
                      key={item.id}
                      onClick={() => setAccessType(item.id)}
                      className={`p-1.5 rounded-xl border flex flex-col justify-between gap-0.5 cursor-pointer transition-all ${
                        accessType === item.id
                          ? 'bg-purple-600/10 border-purple-500/60'
                          : 'bg-black/40 border-white/10 hover:border-white/20'
                      }`}
                    >

                      <div className="flex justify-between items-center">

                        <span className="text-[10px] font-semibold text-white">
                          {item.title}
                        </span>

                        <div
                          className={`w-2.5 h-2.5 rounded-full border flex items-center justify-center ${
                            accessType === item.id
                              ? 'border-purple-400 bg-purple-500'
                              : 'border-white/30'
                          }`}
                        >
                          {accessType === item.id && (
                            <div className="w-1 h-1 bg-black rounded-full" />
                          )}
                        </div>

                      </div>

                      <p className="text-[8px] text-white/50 leading-tight m-0 line-clamp-1">
                        {item.desc}
                      </p>

                    </div>

                  ))}

                </div>
              </div>

            </div>

            {/* Add Website Participants Section */}
            <div className="flex flex-col gap-2 bg-[#111116] border border-white/[0.08] rounded-2xl p-3.5 flex-1 min-h-0">

              <div className="flex justify-between items-center shrink-0">

                <label className="text-[11px] font-semibold text-white/70 uppercase tracking-wider">
                  Add Website Participants ({selectedParticipants.length} selected)
                </label>

                <input
                  type="text"
                  placeholder="Search users..."
                  value={userSearchQuery}
                  onChange={(e) => setUserSearchQuery(e.target.value)}
                  className="bg-black/40 border border-white/10 rounded-lg px-2.5 py-1 text-[11px] text-white placeholder-white/30 outline-none w-32"
                />

              </div>

              <div className="flex flex-col gap-1.5 overflow-y-auto pr-1 flex-1 custom-scrollbar">

                {filteredUsers.map(user => {

                  const isSelected = selectedParticipants.some(
                    p => p.id === user.id
                  )

                  return (

                    <div
                      key={user.id}
                      onClick={() => toggleParticipant(user)}
                      className={`flex items-center justify-between px-3 py-1.5 rounded-xl border cursor-pointer transition-all shrink-0 ${
                        isSelected
                          ? 'bg-purple-600/20 border-purple-500/50 text-white'
                          : 'bg-black/30 border-white/5 text-white/70 hover:border-white/20'
                      }`}
                    >

                      <div className="flex items-center gap-2">

                        <div className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 font-bold text-[10px] flex items-center justify-center">
                          {user.name.charAt(0)}
                        </div>

                        <div className="flex flex-col">

                          <span className="text-xs font-medium text-white">
                            {user.name}
                          </span>

                          <span className="text-[9px] text-white/40">
                            {user.email}
                          </span>

                        </div>

                      </div>

                      <div
                        className={`w-4 h-4 rounded flex items-center justify-center border ${
                          isSelected
                            ? 'bg-purple-500 border-purple-400 text-black'
                            : 'border-white/20'
                        }`}
                      >
                        {isSelected && (
                          <Check size={11} strokeWidth={3} />
                        )}
                      </div>

                    </div>

                  )
                })}

              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 flex flex-col gap-3 justify-between">

            <div className="bg-[#111116] border border-white/[0.08] rounded-2xl p-5 flex flex-col justify-between flex-1">

              <div className="flex justify-between items-center">

                <div className="flex items-center gap-2">

                  <Clock size={16} className="text-purple-400" />

                  <span className="text-xl font-semibold text-white uppercase tracking-wider">
                    Pomodoro Engine
                  </span>

                </div>

                <div className="bg-black/40 border border-white/10 px-3 py-1 rounded-xl flex items-center gap-2">

                  <span className="text-[9px] text-white/40 uppercase">
                    Total
                  </span>

                  <span className="text-xs font-bold text-white">
                    {formattedDuration}
                  </span>

                </div>

              </div>

              {/* Focus Minutes */}
              <div className="flex flex-col gap-1.5">

                <div className="flex justify-between text-xs">

                  <span className="text-white/70 font-medium">
                    Focus Minutes
                  </span>

                  <span className="text-purple-400 font-bold">
                    {focusMinutes}m
                  </span>

                </div>

                <input
                  type="range"
                  min="10"
                  max="60"
                  step="5"
                  value={focusMinutes}
                  onChange={(e) => setFocusMinutes(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer py-1"
                />

              </div>

              {/* Short Break */}
              <div className="flex flex-col gap-1.5">

                <div className="flex justify-between text-xs">

                  <span className="text-white/70 font-medium">
                    Short Break
                  </span>

                  <span className="text-purple-400 font-bold">
                    {shortBreak}m
                  </span>

                </div>

                <input
                  type="range"
                  min="3"
                  max="15"
                  step="1"
                  value={shortBreak}
                  onChange={(e) => setShortBreak(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer py-1"
                />

              </div>

              {/* Long Break */}
              <div className="flex flex-col gap-1.5">

                <div className="flex justify-between text-xs">

                  <span className="text-white/70 font-medium">
                    Long Break (After Cycles)
                  </span>

                  <span className="text-purple-400 font-bold">
                    {longBreak}m
                  </span>

                </div>

                <input
                  type="range"
                  min="10"
                  max="30"
                  step="5"
                  value={longBreak}
                  onChange={(e) => setLongBreak(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer py-1"
                />

              </div>

              {/* Number of Cycles */}
              <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">

                <div className="flex flex-col">

                  <span className="text-xs font-medium text-white">
                    Number of Cycles
                  </span>

                  <span className="text-[9px] text-white/40">
                    Long break triggers after completion
                  </span>

                </div>

                <div className="flex items-center gap-2.5 bg-black/40 border border-white/10 rounded-xl p-1.5">

                  <button
                    type="button"
                    onClick={() => setCycles(Math.max(1, cycles - 1))}
                    className="w-6 h-6 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg text-white transition-all cursor-pointer"
                  >
                    <Minus size={12} />
                  </button>

                  <span className="text-xs font-bold text-white w-4 text-center">
                    {cycles}
                  </span>

                  <button
                    type="button"
                    onClick={() => setCycles(cycles + 1)}
                    className="w-6 h-6 flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg text-white transition-all cursor-pointer"
                  >
                    <Plus size={12} />
                  </button>

                </div>

              </div>

            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 shrink-0">

              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-white transition-all cursor-pointer text-center"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="flex-[2] py-2.5 bg-white hover:bg-white/90 text-black rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xl shadow-white/10"
              >
                Start Session
                <ArrowRight size={14} />
              </button>

            </div>

          </div>

        </form>
      </div>

      {/* ========================================================= */}
      {/* NEW: INVITATION LINK MODAL                                 */}
      {/* ========================================================= */}

      {inviteModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-5">

          <div className="w-full max-w-lg bg-[#111116] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden">

            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-xl bg-purple-500/15 border border-purple-500/20 flex items-center justify-center">
                  <Users size={18} className="text-purple-400" />
                </div>

                <div>

                  <h2 className="text-sm font-semibold text-white">
                    Team Room Created
                  </h2>

                  <p className="text-[11px] text-white/40">
                    Invite other students to join your room.
                  </p>

                </div>

              </div>

              <button
                type="button"
                onClick={() =>
                  setInviteModal({
                    isOpen: false,
                    link: '',
                    session: null
                  })
                }
                className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              >
                <X size={17} />
              </button>

            </div>

            {/* Modal Body */}
            <div className="p-6 flex flex-col gap-5">

              <div>

                <p className="text-[11px] text-white/40 uppercase tracking-wider mb-2">
                  Team Room
                </p>

                <p className="text-sm font-semibold text-white">
                  {inviteModal.session?.title}
                </p>

              </div>

              {/* Invite Link */}
              <div className="flex flex-col gap-2">

                <label className="text-[11px] text-white/50">
                  Invitation Link
                </label>

                <div className="flex items-center gap-2">

                  <div className="flex-1 flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-2.5 min-w-0">

                    <LinkIcon
                      size={14}
                      className="text-purple-400 shrink-0"
                    />

                    <span className="text-[11px] text-white/70 truncate">
                      {inviteModal.link}
                    </span>

                  </div>

                  <button
                    type="button"
                    onClick={handleCopyInviteLink}
                    className={`shrink-0 px-4 py-2.5 rounded-xl text-[11px] font-semibold transition-all flex items-center gap-1.5 ${
                      linkCopied
                        ? 'bg-emerald-500 text-black'
                        : 'bg-purple-600 hover:bg-purple-500 text-white'
                    }`}
                  >

                    {linkCopied ? (
                      <>
                        <Check size={13} />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        Copy
                      </>
                    )}

                  </button>

                </div>

              </div>

              {/* Info */}
              <div className="bg-purple-500/[0.06] border border-purple-500/15 rounded-xl p-3.5">

                <p className="text-[11px] text-purple-200/80 leading-relaxed m-0">
                  Share this link with your classmates through WhatsApp,
                  email, or any other platform. Anyone with the link can
                  use it to open this Team Room.
                </p>

              </div>

              {/* Buttons */}
              <div className="flex gap-3">

                <button
                  type="button"
                  onClick={() =>
                    setInviteModal({
                      isOpen: false,
                      link: '',
                      session: null
                    })
                  }
                  className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold text-white transition-all cursor-pointer"
                >
                  Stay Here
                </button>

                <button
                  type="button"
                  onClick={handleEnterTeamRoom}
                  className="flex-[1.5] py-2.5 bg-white hover:bg-white/90 text-black rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  Enter Team Room
                  <ArrowRight size={14} />
                </button>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  )
}