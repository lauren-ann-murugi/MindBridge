
//ORIGINAL
// 'use client';

// import { useState } from 'react';
// import Sidebar from '@/components/common/Sidebar';
// import Topbar from '@/components/common/Topbar';

// export default function StudentSettings() {
//   const [activeTab, setActiveTab] = useState('general');
//   const [formData, setFormData] = useState({
//     name: 'Alex Thorne',
//     email: 'alex.thorne@mindbridge.edu',
//     institution: 'MindBridge Institute of Technology',
//     notifications: true,
//     soundEffects: true,
//     aiAssistanceLevel: 'high',
//     autoSaveNotes: true,
//   });
//   const [passwordData, setPasswordData] = useState({ current: '', next: '', confirm: '' });
//   const [statusMessage, setStatusMessage] = useState('');

//   const handleChange = (field, value) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//     setStatusMessage('');
//   };

//   const handleSave = (e) => {
//     e.preventDefault();
//     setStatusMessage('Changes updated successfully.');
//     setTimeout(() => setStatusMessage(''), 4000);
//   };

//   const handlePasswordChange = (e) => {
//     e.preventDefault();
//     if (passwordData.next !== passwordData.confirm) {
//       setStatusMessage('Error: New passwords do not match.');
//       return;
//     }
//     setStatusMessage('Password updated successfully.');
//     setPasswordData({ current: '', next: '', confirm: '' });
//     setTimeout(() => setStatusMessage(''), 4000);
//   };

//   return (
//     <div style={{ display: 'flex', minHeight: '100vh', background: '#09090b', color: '#fff', fontFamily: "'Inter', sans-serif" }}>
//       <Sidebar />
      
//       <div style={{ marginLeft: '240px', flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, boxSizing: 'border-box' }}>
//         <Topbar sidebarWidth={240} />
        
//         {/* Symmetrically Centered Main Container Wrapper */}
//         <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto', padding: '40px 24px', boxSizing: 'border-box' }}>
          
//           <div style={{ marginBottom: '28px' }}>
//             <span style={{ fontSize: '10px', background: 'rgba(255,255,255,0.04)', padding: '4px 10px', borderRadius: '20px', letterSpacing: '0.06em', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
//               ENTERPRISE USER CONFIGURATION
//             </span>
//             <h1 style={{ margin: '8px 0 0', fontSize: '32px', fontWeight: 400, fontFamily: "'Cormorant Garamond', serif" }}>
//               Control <span style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)' }}>Center</span>
//             </h1>
//           </div>

//           {/* Navigation Tabs */}
//           <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '32px', paddingBottom: '12px', flexWrap: 'wrap' }}>
//             {[
//               { id: 'general', label: 'General & Profile' },
//               { id: 'security', label: 'Security & Sessions' },
//               { id: 'ai', label: 'AI Twin Parameters' },
//               { id: 'notifications', label: 'Notifications' }
//             ].map(tab => (
//               <button
//                 key={tab.id}
//                 onClick={() => { setActiveTab(tab.id); setStatusMessage(''); }}
//                 style={{
//                   background: activeTab === tab.id ? 'rgba(255,255,255,0.08)' : 'transparent',
//                   color: activeTab === tab.id ? '#fff' : 'rgba(255,255,255,0.5)',
//                   border: '1px solid',
//                   borderColor: activeTab === tab.id ? 'rgba(255,255,255,0.12)' : 'transparent',
//                   borderRadius: '8px',
//                   padding: '8px 16px',
//                   fontSize: '13px',
//                   fontWeight: 500,
//                   cursor: 'pointer',
//                   transition: 'all 0.2s'
//                 }}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>

//           {statusMessage && (
//             <div style={{ background: statusMessage.includes('Error') ? 'rgba(248, 113, 113, 0.1)' : 'rgba(46, 204, 113, 0.1)', border: '1px solid', borderColor: statusMessage.includes('Error') ? 'rgba(248, 113, 113, 0.2)' : 'rgba(46, 204, 113, 0.2)', borderRadius: '8px', padding: '14px 20px', color: statusMessage.includes('Error') ? '#f87171' : '#2ecc71', fontSize: '13px', marginBottom: '24px' }}>
//               {statusMessage}
//             </div>
//           )}

//           {/* TAB 1: GENERAL */}
//           {activeTab === 'general' && (
//             <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
//               <div style={cardStyle}>
//                 <h3 style={cardHeaderStyle}>Student Credentials</h3>
//                 <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                     <label style={labelStyle}>Full Name</label>
//                     <input type="text" value={formData.name} onChange={e => handleChange('name', e.target.value)} style={inputStyle} />
//                   </div>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                     <label style={labelStyle}>Academic Email</label>
//                     <input type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)} style={inputStyle} />
//                   </div>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: 'span 2' }}>
//                     <label style={labelStyle}>Enrolled Institution</label>
//                     <input type="text" value={formData.institution} onChange={e => handleChange('institution', e.target.value)} style={inputStyle} />
//                   </div>
//                 </div>
//               </div>
//               <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//                 <button type="submit" style={primaryBtnStyle}>Save Changes</button>
//               </div>
//             </form>
//           )}

//           {/* TAB 2: SECURITY */}
//           {activeTab === 'security' && (
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
//               <form onSubmit={handlePasswordChange} style={cardStyle}>
//                 <h3 style={cardHeaderStyle}>Update Password</h3>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                     <label style={labelStyle}>Current Password</label>
//                     <input type="password" value={passwordData.current} onChange={e => setPasswordData({...passwordData, current: e.target.value})} style={inputStyle} required />
//                   </div>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                     <label style={labelStyle}>New Password</label>
//                     <input type="password" value={passwordData.next} onChange={e => setPasswordData({...passwordData, next: e.target.value})} style={inputStyle} required />
//                   </div>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                     <label style={labelStyle}>Confirm New Password</label>
//                     <input type="password" value={passwordData.confirm} onChange={e => setPasswordData({...passwordData, confirm: e.target.value})} style={inputStyle} required />
//                   </div>
//                 </div>
//                 <div style={{ marginTop: '24px' }}>
//                   <button type="submit" style={primaryBtnStyle}>Update Password</button>
//                 </div>
//               </form>

//               <div style={cardStyle}>
//                 <h3 style={cardHeaderStyle}>Active Sessions</h3>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#19191d', padding: '16px', borderRadius: '10px' }}>
//                   <div>
//                     <span style={{ fontSize: '13px', fontWeight: 500, display: 'block' }}>Chrome on Windows (Current Session)</span>
//                     <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>IP: 197.232.10.14 • Nairobi, Kenya</span>
//                   </div>
//                   <span style={{ fontSize: '11px', color: '#2ecc71', background: 'rgba(46,204,113,0.1)', padding: '4px 8px', borderRadius: '4px' }}>Active</span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* TAB 3: AI CONFIGURATION */}
//           {activeTab === 'ai' && (
//             <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
//               <div style={cardStyle}>
//                 <h3 style={cardHeaderStyle}>Neural Twin Parameters</h3>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                     <label style={labelStyle}>AI Guidance Depth</label>
//                     <select value={formData.aiAssistanceLevel} onChange={e => handleChange('aiAssistanceLevel', e.target.value)} style={inputStyle}>
//                       <option value="low">Subtle Hints & Prompts</option>
//                       <option value="balanced">Adaptive Balanced Breakdown</option>
//                       <option value="high">Deep Cognitive Re-engineering (Intensive)</option>
//                     </select>
//                   </div>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
//                     <div>
//                       <span style={{ fontSize: '14px', fontWeight: 500, display: 'block' }}>Auto-synced Revision Notes</span>
//                       <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Allow AI Twin to summarize library documents automatically.</span>
//                     </div>
//                     <input type="checkbox" checked={formData.autoSaveNotes} onChange={e => handleChange('autoSaveNotes', e.target.checked)} style={{ width: '18px', height: '18px', accentColor: '#fff', cursor: 'pointer' }} />
//                   </div>
//                 </div>
//               </div>
//               <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//                 <button type="submit" style={primaryBtnStyle}>Save AI Settings</button>
//               </div>
//             </form>
//           )}

//           {/* TAB 4: NOTIFICATIONS */}
//           {activeTab === 'notifications' && (
//             <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
//               <div style={cardStyle}>
//                 <h3 style={cardHeaderStyle}>Alert Preferences</h3>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
//                   <div>
//                     <span style={{ fontSize: '14px', fontWeight: 500, display: 'block' }}>Live Match / Battle Push Alerts</span>
//                     <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Get notified instantly when arena challenges begin.</span>
//                   </div>
//                   <input type="checkbox" checked={formData.notifications} onChange={e => handleChange('notifications', e.target.checked)} style={{ width: '18px', height: '18px', accentColor: '#fff', cursor: 'pointer' }} />
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' }}>
//                   <div>
//                     <span style={{ fontSize: '14px', fontWeight: 500, display: 'block' }}>Battle Sound Effects</span>
//                     <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Play audio indicators during countdown ticks.</span>
//                   </div>
//                   <input type="checkbox" checked={formData.soundEffects} onChange={e => handleChange('soundEffects', e.target.checked)} style={{ width: '18px', height: '18px', accentColor: '#fff', cursor: 'pointer' }} />
//                 </div>
//               </div>
//               <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
//                 <button type="submit" style={primaryBtnStyle}>Save Preferences</button>
//               </div>
//             </form>
//           )}

//         </div>
//       </div>
//     </div>
//   );
// }

// const cardStyle = {
//   background: '#121215',
//   border: '1px solid rgba(255,255,255,0.06)',
//   borderRadius: '16px',
//   padding: '32px',
//   boxSizing: 'border-box'
// };

// const cardHeaderStyle = {
//   fontSize: '11px',
//   fontWeight: 700,
//   color: 'rgba(255,255,255,0.4)',
//   letterSpacing: '0.1em',
//   textTransform: 'uppercase',
//   margin: '0 0 24px 0'
// };

// const labelStyle = {
//   fontSize: '12px',
//   color: 'rgba(255,255,255,0.6)',
//   fontWeight: 500
// };

// const inputStyle = {
//   background: '#19191d',
//   border: '1px solid rgba(255,255,255,0.08)',
//   borderRadius: '8px',
//   padding: '12px 16px',
//   color: '#fff',
//   fontSize: '14px',
//   outline: 'none',
//   width: '100%',
//   boxSizing: 'border-box'
// };

// const primaryBtnStyle = {
//   background: '#fff',
//   color: '#000',
//   border: 'none',
//   borderRadius: '8px',
//   padding: '12px 24px',
//   fontSize: '14px',
//   fontWeight: 600,
//   cursor: 'pointer'
// };



'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Activity, Award, Bell, BookOpen, CalendarDays, Check, CheckCircle2, Clock3, Flame, Gauge, Globe, GraduationCap, Mail, Maximize2, Minimize2, Minus, MoreHorizontal, Pin, Plus, Search, Sparkles, Swords, Target, Trophy, Users, Video, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import ShredButton from '@/components/common/ShredButton';
import ActivityProgressRing from '@/components/common/ActivityProgressRing';
import SecuritySettingsPanel from '@/components/common/SecuritySettingsPanel';
import { useNotification } from '@/context/NotificationContext';

export default function StudentSettings() {
  const { user: authUser, loading: authLoading } = useAuth();
  const { notifications, unreadCount, markAllRead, clearAll } = useNotification();
  const [activeTab, setActiveTab] = useState('general');
  const [profileDetailsEditableAt, setProfileDetailsEditableAt] = useState(null);
  const [profileDetailsLocked, setProfileDetailsLocked] = useState(false);
  const [joinedAt, setJoinedAt] = useState(null);
  const [isSavingAITwin, setIsSavingAITwin] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    country: '',
    age: '',
    level: 0,
    institution: '',
    courseOfStudy: '',
    academicLevel: '',
    bio: '',
    interests: [],
    profilePicture: '',
    preferredCourses: '',
    learningGoals: '',
    dailyStudyTarget: 30,
    studyReminderSchedule: '18:00',
    studyRemindersEnabled: true,
    findClassmates: true,
    profileVisibility: 'classmates',
    allowConnections: true,
    onlineStatus: true,
    directMessages: 'classmates',
    teamRoomInvitations: true,
    progressVisibility: 'private',
    twoFactorEnabled: false,
    loginAlerts: true,
    recoveryEmail: '',
    aiTwinName: 'MindBridge Twin',
    notifications: true,
    assignmentAlerts: true,
    battleInvitations: true,
    streakWarnings: true,
    resourceNotifications: true,
    systemAlerts: true,
    emailNotifications: true,
    quietHours: false,
    quietHoursStart: '22:00',
    quietHoursEnd: '07:00',
    notificationDigest: 'instant',
    browserNotifications: false,
    notificationSound: true,
    soundEffects: true,
    aiAssistanceLevel: 'balanced',
    aiPersonality: 'patient',
    aiResponseDetail: 'balanced',
    aiTeachingStyle: 'step-by-step',
    aiDifficulty: 'adaptive',
    aiPreferredSubjects: '',
    aiWeakTopics: '',
    aiQuizPreference: 'mixed',
    aiReminderFrequency: 'daily',
    aiLanguage: 'English',
    aiPersonalization: true,
    aiProgressTracking: true,
    autoSaveNotes: true,
  });
  
  // New State for Courses, Units, and Social/Metrics Data
  const [courses, setCourses] = useState([]);
  const [newCourseName, setNewCourseName] = useState('');
  const [newUnitName, setNewUnitName] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [courseToRemove, setCourseToRemove] = useState(null);
  const [isRemovingCourse, setIsRemovingCourse] = useState(false);
  const removeCourseCancelButtonRef = useRef(null);

  useEffect(() => {
    if (courseToRemove) removeCourseCancelButtonRef.current?.focus();
  }, [courseToRemove]);

  const saveEnrolledCourses = async (nextCourses) => {
    const response = await api.put('/student/enrolled-courses', { courses: nextCourses });
    if (response.error) throw new Error(response.message || 'Could not save courses.');
    const savedCourses = Array.isArray(response.data?.courses) ? response.data.courses : nextCourses;
    setCourses(savedCourses);
    setStatusMessage('Courses and units saved successfully.');
  };

  const [socialData, setSocialData] = useState({
    followers: [],
    following: [],
    blocked: [],
    favorites: [],
    incomingRequests: [],
    outgoingRequests: [],
  });
  const [socialActionUserId, setSocialActionUserId] = useState(null);
  const [socialLoading, setSocialLoading] = useState(true);
  const [socialError, setSocialError] = useState('');
  const [isSavingSocialPreferences, setIsSavingSocialPreferences] = useState(false);
  const [pinnedUsers, setPinnedUsers] = useState([]);
  const [pinSearch, setPinSearch] = useState('');
  const [pinSearchResults, setPinSearchResults] = useState([]);
  const [pinSearchMessage, setPinSearchMessage] = useState('');
  const [pinSearchLoading, setPinSearchLoading] = useState(false);
  const [pinActionUserId, setPinActionUserId] = useState(null);
  const [pinnedUsersLoading, setPinnedUsersLoading] = useState(true);
  const [showPinnedAccounts, setShowPinnedAccounts] = useState(true);

  const [metrics, setMetrics] = useState({
    hoursSpent: 0,
    achievements: [],
    focusPartners: [],
  });
  const [metricsLoading, setMetricsLoading] = useState(true);
  const [metricsError, setMetricsError] = useState('');
  const [sessionHistory, setSessionHistory] = useState([]);
  const [sessionHistoryFilter, setSessionHistoryFilter] = useState('room');
  const [sessionHistorySearch, setSessionHistorySearch] = useState('');
  const [sessionHistoryMinimized, setSessionHistoryMinimized] = useState(false);
  const [sessionHistoryMaximized, setSessionHistoryMaximized] = useState(false);
  const [sessionHistoryLoading, setSessionHistoryLoading] = useState(true);
  const [sessionHistoryError, setSessionHistoryError] = useState('');
  const [studyActivity, setStudyActivity] = useState({ study_date: '', seconds_studied: 0 });
  const [studyActivityError, setStudyActivityError] = useState('');

  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState('');
  const [newInterest, setNewInterest] = useState('');
  const [socialLinks, setSocialLinks] = useState([]);
  const [socialLinksOpen, setSocialLinksOpen] = useState(false);
  const [draftSocialLinks, setDraftSocialLinks] = useState([]);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [draftSchedule, setDraftSchedule] = useState({ hour: 6, minute: 0, second: 0, period: 'PM' });

  const loadActivityMetrics = useCallback(async () => {
    setMetricsLoading(true);
    try {
      const response = await api.get('/student/activity-metrics');
      if (response.error || !response.data) {
        throw new Error(response.message || 'Could not load activity metrics.');
      }
      const data = response.data;
      setMetrics({
        hoursSpent: data.hoursSpent ?? 0,
        achievements: Array.isArray(data.achievements) ? data.achievements : [],
        focusPartners: Array.isArray(data.focusPartners) ? data.focusPartners : [],
        questionsAnswered: data.questionsAnswered ?? 0,
        correctAnswerRate: data.correctAnswerRate ?? 0,
        currentStreak: data.currentStreak ?? 0,
        longestStreak: data.longestStreak ?? 0,
        xp: data.xp ?? 0,
        battlesCompleted: data.battlesCompleted ?? 0,
        battleWins: data.battleWins ?? 0,
        battleLosses: data.battleLosses ?? 0,
        courseProgress: data.courseProgress ?? 0,
        quizPerformance: data.quizPerformance ?? 0,
      });
      if (data.progressVisibility) {
        setFormData(current => ({ ...current, progressVisibility: data.progressVisibility }));
      }
      setMetricsError('');
    } catch (error) {
      setMetricsError(error.message || 'Could not load activity metrics.');
    } finally {
      setMetricsLoading(false);
    }
  }, []);

  const handleProgressVisibilityChange = async (visibility) => {
    const previousVisibility = formData.progressVisibility;
    handleChange('progressVisibility', visibility);
    const response = await api.put('/student/activity-metrics', { progressVisibility: visibility });
    if (response.error) {
      handleChange('progressVisibility', previousVisibility);
      setStatusMessage(`Error: ${response.message || 'Could not save progress visibility.'}`);
      return;
    }
    setStatusMessage('Progress visibility updated.');
  };

  useEffect(() => {
    if (authLoading) return undefined;
    const refreshMetrics = () => loadActivityMetrics();
    window.addEventListener('mindbridge:activity-updated', refreshMetrics);
    return () => window.removeEventListener('mindbridge:activity-updated', refreshMetrics);
  }, [authLoading, loadActivityMetrics]);

  useEffect(() => {
    if (!profileDetailsLocked || !profileDetailsEditableAt) return;

    const unlockAt = Date.parse(profileDetailsEditableAt || '');
    if (!Number.isFinite(unlockAt)) return;

    const timer = window.setTimeout(
      () => setProfileDetailsLocked(false),
      Math.max(unlockAt - Date.now(), 0)
    );
    return () => window.clearTimeout(timer);
  }, [profileDetailsEditableAt, profileDetailsLocked]);

  useEffect(() => {
    if (authLoading) return;

    async function fetchPinnedUsers() {
      try {
        const response = await api.get('/student/pins');
        if (response.error) throw new Error(response.message || 'Could not load pinned accounts.');
        setPinnedUsers(Array.isArray(response.data?.pins) ? response.data.pins : []);
      } catch (error) {
        setPinSearchMessage(error.message || 'Could not load pinned accounts.');
      } finally {
        setPinnedUsersLoading(false);
      }
    }

    fetchPinnedUsers();
  }, [authLoading]);

  useEffect(() => {
    if (authLoading) return;
    let active = true;

    async function fetchSocialData() {
      try {
        const response = await api.get('/student/social');
        if (response.error) throw new Error(response.message || 'Could not load social connections.');
        if (active) {
          setSocialData(response.data || {});
          setSocialError('');
        }
      } catch (error) {
        if (active) setSocialError(error.message || 'Could not load social connections.');
      } finally {
        if (active) setSocialLoading(false);
      }
    }

    fetchSocialData();
    return () => {
      active = false;
    };
  }, [authLoading]);

  useEffect(() => {
    if (authLoading) return;

    async function fetchSessionHistory() {
      try {
        const response = await api.get('/student/session-history');
        if (response.error) throw new Error(response.message || 'Could not load recent sessions.');
        setSessionHistory(Array.isArray(response.data?.sessions) ? response.data.sessions : []);
      } catch (error) {
        setSessionHistoryError(error.message || 'Could not load recent sessions.');
      } finally {
        setSessionHistoryLoading(false);
      }
    }

    fetchSessionHistory();
  }, [authLoading]);

  useEffect(() => {
    if (!sessionHistoryMaximized) return undefined;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setSessionHistoryMaximized(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [sessionHistoryMaximized]);

  useEffect(() => {
    if (authLoading) return;
    let active = true;
    const applyStudyActivity = (activity) => {
      if (!activity?.study_date) return;
      setStudyActivity({
        study_date: activity.study_date,
        seconds_studied: Number(activity.seconds_studied) || 0,
      });
      setStudyActivityError('');
    };
    const onStudyProgress = (event) => applyStudyActivity(event.detail);

    async function fetchStudyActivity() {
      try {
        const date = getLocalStudyDate();
        const response = await api.get(`/student/study-activity?date=${date}`);
        if (response.error) throw new Error(response.message || 'Could not load today’s study time.');
        if (active) applyStudyActivity(response.data);
      } catch (error) {
        if (active) setStudyActivityError(error.message || 'Could not load today’s study time.');
      }
    }

    window.addEventListener('mindbridge:study-progress', onStudyProgress);
    fetchStudyActivity();
    return () => {
      active = false;
      window.removeEventListener('mindbridge:study-progress', onStudyProgress);
    };
  }, [authLoading]);

  // Fetch live user settings, courses, social graphs, and metrics on mount
  useEffect(() => {
    if (authLoading) return;

    const accountName = authUser?.full_name || authUser?.fullName || authUser?.name || '';
    const accountProfile = {
      name: accountName,
      username: authUser?.username || '',
      email: authUser?.email || '',
      country: authUser?.country || '',
      age: authUser?.age ?? '',
      level: authUser?.level ?? 0,
      institution: authUser?.institution || '',
      courseOfStudy: authUser?.major || authUser?.courseOfStudy || '',
      academicLevel: authUser?.academic_level || authUser?.academicLevel || '',
    };

    async function fetchUserSettings() {
      try {
        const response = await api.get('/student/settings');
        if (response.error || !response.data) throw new Error(response.message || 'Failed to fetch user settings.');
        const data = response.data;
        setProfileDetailsEditableAt(data.profileDetailsEditableAt || null);
        setProfileDetailsLocked(Boolean(data.profileDetailsLocked));
        setJoinedAt(data.created_at || authUser?.created_at || null);
        
        setFormData({
          name: data.name || data.full_name || accountProfile.name,
          username: data.username || accountProfile.username,
          email: data.email || accountProfile.email,
          country: data.country || accountProfile.country,
          age: data.age ?? accountProfile.age,
          level: data.level ?? accountProfile.level,
          institution: data.institution || accountProfile.institution,
          courseOfStudy: data.courseOfStudy || data.major || data.preferredCourses || accountProfile.courseOfStudy,
          academicLevel: data.academicLevel || data.academic_level || accountProfile.academicLevel,
          bio: data.bio || '',
          interests: Array.isArray(data.interests) ? data.interests : [],
          socialLinks: Array.isArray(data.socialLinks) ? data.socialLinks : [],
          profilePicture: data.profilePicture || '',
          preferredCourses: data.preferredCourses || '',
          learningGoals: data.learningGoals || '',
          dailyStudyTarget: data.dailyStudyTarget || 30,
          studyReminderSchedule: data.studyReminderSchedule || '18:00',
          studyRemindersEnabled: data.studyRemindersEnabled ?? true,
          findClassmates: data.findClassmates ?? true,
          profileVisibility: data.profileVisibility || 'classmates',
          allowConnections: data.allowConnections ?? true,
          onlineStatus: data.onlineStatus ?? true,
          directMessages: data.directMessages || 'classmates',
          teamRoomInvitations: data.teamRoomInvitations ?? true,
          twoFactorEnabled: data.twoFactorEnabled ?? false,
          loginAlerts: data.loginAlerts ?? true,
          recoveryEmail: data.recoveryEmail || '',
          aiTwinName: data.aiTwinName || 'MindBridge Twin',
          notifications: data.notificationPreferences?.notifications ?? data.notifications ?? true,
          assignmentAlerts: data.notificationPreferences?.assignmentAlerts ?? data.assignmentAlerts ?? true,
          battleInvitations: data.notificationPreferences?.battleInvitations ?? data.battleInvitations ?? true,
          streakWarnings: data.notificationPreferences?.streakWarnings ?? data.streakWarnings ?? true,
          resourceNotifications: data.notificationPreferences?.resourceNotifications ?? data.resourceNotifications ?? true,
          systemAlerts: data.notificationPreferences?.systemAlerts ?? data.systemAlerts ?? true,
          emailNotifications: data.notificationPreferences?.emailNotifications ?? data.emailNotifications ?? true,
          quietHours: data.notificationPreferences?.quietHours ?? data.quietHours ?? false,
          quietHoursStart: data.notificationPreferences?.quietHoursStart || '22:00',
          quietHoursEnd: data.notificationPreferences?.quietHoursEnd || '07:00',
          notificationDigest: data.notificationPreferences?.notificationDigest || 'instant',
          browserNotifications: data.notificationPreferences?.browserNotifications ?? false,
          notificationSound: data.notificationPreferences?.notificationSound ?? data.notificationSound ?? true,
          soundEffects: data.soundEffects ?? true,
          aiAssistanceLevel: data.aiAssistanceLevel || 'balanced',
          aiPersonality: data.aiPersonality || 'patient',
          aiResponseDetail: data.aiResponseDetail || 'balanced',
          aiTeachingStyle: data.aiTeachingStyle || 'step-by-step',
          aiDifficulty: data.aiDifficulty || 'adaptive',
          aiPreferredSubjects: data.aiPreferredSubjects || '',
          aiWeakTopics: data.aiWeakTopics || '',
          aiQuizPreference: data.aiQuizPreference || 'mixed',
          aiReminderFrequency: data.aiReminderFrequency || 'daily',
          aiLanguage: data.aiLanguage || 'English',
          aiPersonalization: data.aiPersonalization ?? true,
          aiProgressTracking: data.aiProgressTracking ?? true,
          autoSaveNotes: data.autoSaveNotes ?? true,
        });

        setSocialLinks(Array.isArray(data.socialLinks) ? data.socialLinks : []);
        setCourses(Array.isArray(data.courses)
          ? data.courses.map(course => ({ ...course, units: Array.isArray(course.units) ? course.units : [] }))
          : []);
        await loadActivityMetrics();
      } catch (err) {
        setFormData((current) => ({
          ...current,
          ...accountProfile,
        }));
      } finally {
        setLoading(false);
        setMetricsLoading(false);
      }
    }
    fetchUserSettings();
  }, [authLoading, authUser, loadActivityMetrics]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setStatusMessage('');
  };

  const toggleInterest = (interest) => {
    const interests = formData.interests.includes(interest)
      ? formData.interests.filter(item => item !== interest)
      : [...formData.interests, interest];
    handleChange('interests', interests);
  };

  const addInterest = () => {
    const interest = newInterest.trim();
    if (!interest || formData.interests.includes(interest)) return;
    handleChange('interests', [...formData.interests, interest]);
    setNewInterest('');
  };

  const openSocialLinks = () => {
    setDraftSocialLinks(socialLinks.length ? socialLinks.map(link => ({ ...link })) : [{ provider: '', handle: '' }]);
    setSocialLinksOpen(true);
  };

  const saveSocialLinks = () => {
    setSocialLinks(draftSocialLinks.filter(link => link.provider && link.handle.trim()).map(link => ({ ...link, handle: link.handle.trim() })));
    setSocialLinksOpen(false);
    setStatusMessage('Social links updated. Save your profile to keep the changes.');
  };

  const openSchedulePicker = () => {
    const [rawHour = '18', rawMinute = '00', rawSecond = '00'] = formData.studyReminderSchedule.split(':');
    const hour24 = Number(rawHour) || 0;
    setDraftSchedule({
      hour: hour24 % 12 || 12,
      minute: Number(rawMinute) || 0,
      second: Number(rawSecond) || 0,
      period: hour24 >= 12 ? 'PM' : 'AM',
    });
    setScheduleOpen(true);
  };

  const saveSchedule = () => {
    const hour24 = draftSchedule.period === 'PM' ? draftSchedule.hour % 12 + 12 : draftSchedule.hour % 12;
    handleChange('studyReminderSchedule', `${String(hour24).padStart(2, '0')}:${String(draftSchedule.minute).padStart(2, '0')}:${String(draftSchedule.second).padStart(2, '0')}`);
    setScheduleOpen(false);
  };

  // Handle Profile Picture Upload / File conversion to Base64 or URL
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePicture: reader.result }));
        setStatusMessage('');
      };
      reader.readAsDataURL(file);
    }
  };

  // Course & Unit Handlers
  const handleAddCourse = async (e) => {
    e.preventDefault();
    const name = newCourseName.trim();
    if (!name) return;
    try {
      const response = await api.post('/student/enrolled-courses', { name });
      if (response.error) throw new Error(response.message || 'Could not add course.');
      const savedCourse = response.data?.course;
      if (savedCourse && !courses.some(course => course.id === savedCourse.id)) {
        setCourses(current => [...current, savedCourse]);
      }
      setNewCourseName('');
      setStatusMessage(response.data?.already_enrolled ? 'Course is already enrolled.' : 'Course saved successfully.');
    } catch (error) {
      setStatusMessage(`Error: ${error.message || 'Could not add course.'}`);
    }
  };

  const handleAddUnit = async (courseId, e) => {
    e.preventDefault();
    if (!newUnitName.trim()) return;
    const nextCourses = courses.map(course => {
      if (course.id === courseId) {
        return { ...course, units: [...course.units, { id: Date.now().toString(), name: newUnitName }] };
      }
      return course;
    });
    try {
      await saveEnrolledCourses(nextCourses);
      setNewUnitName('');
    } catch (error) {
      setStatusMessage(`Error: ${error.message || 'Could not save unit.'}`);
    }
  };

  const handleRemoveCourse = (course, triggerButton) => {
    triggerButton?.blur();
    setCourseToRemove(course);
  };

  const handleConfirmRemoveCourse = async () => {
    if (!courseToRemove || isRemovingCourse) return;

    setIsRemovingCourse(true);
    try {
      await new Promise(resolve => window.setTimeout(resolve, 1500));
      await saveEnrolledCourses(courses.filter(course => course.id !== courseToRemove.id));
      setCourseToRemove(null);
    } catch (error) {
      setStatusMessage(`Error: ${error.message || 'Could not remove course.'}`);
      setCourseToRemove(null);
    } finally {
      setIsRemovingCourse(false);
    }
  };

  const handleRemoveUnit = async (courseId, unitId) => {
    const nextCourses = courses.map(course => {
      if (course.id === courseId) {
        return { ...course, units: course.units.filter(u => u.id !== unitId) };
      }
      return course;
    });
    try {
      await saveEnrolledCourses(nextCourses);
    } catch (error) {
      setStatusMessage(`Error: ${error.message || 'Could not remove unit.'}`);
    }
  };

  // Social Relationship Management Handlers
  const handleSocialAction = async (actionType, targetUserId) => {
    setSocialActionUserId(targetUserId);
    try {
      const response = await api.post('/student/social', { actionType, targetUserId });
      if (response.error) throw new Error(response.message || 'Could not update social connections.');
      setSocialData(response.data?.social || {});
      setSocialError('');

      const nextRelationshipStatus = {
        request_connection: 'request_sent',
        accept_request: 'follows_you',
        decline_request: 'none',
        unfollow: 'none',
        remove_follower: 'none',
      }[actionType];
      if (actionType === 'block') {
        setPinSearchResults(current => current.filter(user => user.id !== targetUserId));
      } else if (nextRelationshipStatus) {
        setPinSearchResults(current => current.map(user => (
          user.id === targetUserId
            ? { ...user, relationshipStatus: nextRelationshipStatus }
            : user
        )));
      }
      setStatusMessage(response.data?.message || 'Social connections updated.');
    } catch (error) {
      setSocialError(error.message || 'Could not update social connections.');
    } finally {
      setSocialActionUserId(null);
    }
  };

  const handleSaveSocialPreferences = async () => {
    setIsSavingSocialPreferences(true);
    setStatusMessage('Saving connection preferences...');
    try {
      const response = await api.put('/student/settings', {
        findClassmates: formData.findClassmates,
        allowConnections: formData.allowConnections,
        onlineStatus: formData.onlineStatus,
        teamRoomInvitations: formData.teamRoomInvitations,
        profileVisibility: formData.profileVisibility,
        directMessages: formData.directMessages,
      });
      if (response.error) throw new Error(response.message || 'Could not save connection preferences.');
      setSocialError('');
      setStatusMessage('Connection preferences saved.');
    } catch (error) {
      setSocialError(error.message || 'Could not save connection preferences.');
      setStatusMessage(`Error: ${error.message || 'Could not save connection preferences.'}`);
    } finally {
      setIsSavingSocialPreferences(false);
    }
    setTimeout(() => setStatusMessage(''), 4000);
  };

  const handleUserSearch = async (e) => {
    e.preventDefault();
    const searchTerm = pinSearch.trim();
    if (searchTerm.length < 2) {
      setPinSearchMessage('Enter at least 2 characters to search for accounts.');
      setPinSearchResults([]);
      return;
    }

    setPinSearchLoading(true);
    setPinSearchMessage('');
    try {
      const response = await api.get(`/student/users?q=${encodeURIComponent(searchTerm)}`);
      if (response.error) throw new Error(response.message || 'Could not search accounts.');
      setPinSearchResults(Array.isArray(response.data?.users) ? response.data.users : []);
    } catch (error) {
      setPinSearchMessage(error.message || 'Could not search accounts.');
      setPinSearchResults([]);
    } finally {
      setPinSearchLoading(false);
    }
  };

  const handleTogglePin = async (user) => {
    const isPinned = pinnedUsers.some(pinnedUser => pinnedUser.id === user.id);
    setPinActionUserId(user.id);
    setPinSearchMessage('');
    try {
      if (isPinned) {
        const response = await api.delete(`/student/pins/${encodeURIComponent(user.id)}`);
        if (response.error) throw new Error(response.message || 'Could not unpin account.');
        setPinnedUsers(current => current.filter(pinnedUser => pinnedUser.id !== user.id));
      } else {
        const response = await api.post('/student/pins', { user_id: user.id });
        if (response.error) throw new Error(response.message || 'Could not pin account.');
        const pinnedUser = response.data?.user || user;
        setPinnedUsers(current => (
          current.some(existing => existing.id === pinnedUser.id)
            ? current
            : [...current, pinnedUser]
        ));
      }
    } catch (error) {
      setPinSearchMessage(error.message || 'Could not update pinned account.');
    } finally {
      setPinActionUserId(null);
    }
  };

  const handleSave = async (e, saveProfileDetails = false) => {
    e.preventDefault();
    const savingAITwin = activeTab === 'ai';
    if (savingAITwin) setIsSavingAITwin(true);
    setStatusMessage('Saving updates...');
    try {
      const payload = {
        ...formData,
        notificationPreferences: {
          notifications: formData.notifications,
          assignmentAlerts: formData.assignmentAlerts,
          battleInvitations: formData.battleInvitations,
          streakWarnings: formData.streakWarnings,
          resourceNotifications: formData.resourceNotifications,
          systemAlerts: formData.systemAlerts,
          emailNotifications: formData.emailNotifications,
          notificationSound: formData.notificationSound,
          quietHours: formData.quietHours,
          quietHoursStart: formData.quietHoursStart,
          quietHoursEnd: formData.quietHoursEnd,
          notificationDigest: formData.notificationDigest,
          browserNotifications: formData.browserNotifications,
        },
        socialLinks,
        major: formData.courseOfStudy,
        preferredCourses: formData.preferredCourses,
        courses,
      };
      if (saveProfileDetails) payload.saveProfileDetails = true;
      const response = await api.put('/student/settings', payload);
      if (response.error) throw new Error(response.message || 'Failed to update settings.');
      setProfileDetailsEditableAt(response.data?.profileDetailsEditableAt || null);
      setProfileDetailsLocked(Boolean(response.data?.profileDetailsLocked));
      window.dispatchEvent(new CustomEvent('mindbridge:learning-preferences-updated', {
        detail: {
          dailyStudyTarget: Number(formData.dailyStudyTarget) || 30,
          learningGoals: formData.learningGoals,
          studyReminderSchedule: formData.studyReminderSchedule,
          studyRemindersEnabled: formData.studyRemindersEnabled,
          notificationSound: formData.notificationSound,
          aiReminderFrequency: formData.aiReminderFrequency,
          aiWeakTopics: formData.aiWeakTopics,
          notificationPreferences: {
            notifications: formData.notifications,
            notificationSound: formData.notificationSound,
            quietHours: formData.quietHours,
            quietHoursStart: formData.quietHoursStart,
            quietHoursEnd: formData.quietHoursEnd,
            browserNotifications: formData.browserNotifications,
          },
        },
      }));
      if (
        (formData.studyRemindersEnabled || formData.browserNotifications)
        && 'Notification' in window
        && window.Notification.permission === 'default'
      ) {
        try {
          await window.Notification.requestPermission();
        } catch (permissionError) {
          console.warn('Could not request browser notification permission:', permissionError);
        }
      }
      setStatusMessage(
        savingAITwin
          ? 'AI Twin preferences saved.'
          : 'Changes updated successfully.'
      );
    } catch (err) {
      setStatusMessage(`Error: ${err.message || 'Failed to save changes.'}`);
    } finally {
      if (savingAITwin) setIsSavingAITwin(false);
    }
    setTimeout(() => setStatusMessage(''), 4000);
  };

  const resetAITwinPreferences = async () => {
    const defaults = {
      aiTwinName: 'MindBridge Twin',
      aiPersonality: 'patient',
      aiResponseDetail: 'balanced',
      aiTeachingStyle: 'step-by-step',
      aiDifficulty: 'adaptive',
      aiAssistanceLevel: 'balanced',
      aiPreferredSubjects: '',
      aiWeakTopics: '',
      aiQuizPreference: 'mixed',
      aiReminderFrequency: 'daily',
      aiLanguage: 'English',
      aiPersonalization: true,
      aiProgressTracking: true,
      autoSaveNotes: true,
    };

    setStatusMessage('Resetting AI Twin preferences...');
    setIsSavingAITwin(true);
    try {
      const response = await api.put('/student/settings', defaults);
      if (response.error) throw new Error(response.message || 'Could not reset AI Twin preferences.');
      setFormData(current => ({ ...current, ...defaults }));
      window.dispatchEvent(new CustomEvent('mindbridge:learning-preferences-updated', {
        detail: {
          aiReminderFrequency: defaults.aiReminderFrequency,
          aiWeakTopics: defaults.aiWeakTopics,
        },
      }));
      setStatusMessage('AI Twin preferences reset and saved.');
    } catch (error) {
      setStatusMessage(`Error: ${error.message || 'Could not reset AI Twin preferences.'}`);
    } finally {
      setIsSavingAITwin(false);
    }
  };

  const profileDetailInputStyle = {
    ...inputStyle,
    ...(profileDetailsLocked ? { opacity: 0.55, cursor: 'not-allowed' } : {}),
  };
  const pinCount = new Set(
    [...socialData.favorites, ...pinnedUsers]
      .map(user => user.id)
      .filter(Boolean)
  ).size;
  const normalizedSessionSearch = normalizeSessionSearch(sessionHistorySearch);
  const visibleSessionHistory = sessionHistory.filter(session => (
    session.event_type === sessionHistoryFilter
    && (
      !normalizedSessionSearch
      || getSessionDateSearchValues(session.started_at)
        .some(value => normalizeSessionSearch(value).includes(normalizedSessionSearch))
    )
  ));
  const groupedSessionHistory = visibleSessionHistory.reduce((groups, session) => {
    const dateKey = formatSessionDate(session.started_at);
    if (!groups.has(dateKey)) groups.set(dateKey, []);
    groups.get(dateKey).push(session);
    return groups;
  }, new Map());
  const dailyTargetSeconds = Math.max(0, Number(formData.dailyStudyTarget) || 0) * 60;
  const studiedSecondsToday = Number(studyActivity.seconds_studied) || 0;
  const dailyTargetProgress = dailyTargetSeconds
    ? Math.min(100, Math.round((studiedSecondsToday / dailyTargetSeconds) * 100))
    : 0;
  const dailyTargetReached = dailyTargetSeconds > 0 && studiedSecondsToday >= dailyTargetSeconds;
  const remainingStudySeconds = Math.max(0, dailyTargetSeconds - studiedSecondsToday);

  return (
    <div style={{ minHeight: '100vh', width: '100%', background: '#09090b', color: '#fff', fontFamily: "'Inter', sans-serif", boxSizing: 'border-box' }}>
      <div style={{ width: '100%', maxWidth: 'none', margin: '0', padding: '34px 30px 60px 16px', boxSizing: 'border-box' }}>
          
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', marginBottom: '28px', flexWrap: 'wrap' }}>
            <div>
            <span style={{ fontSize: '10px', background: 'rgba(255,255,255,0.04)', padding: '4px 10px', borderRadius: '20px', letterSpacing: '0.06em', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
              ENTERPRISE USER CONFIGURATION
            </span>
            <h1 style={{ margin: '8px 0 0', fontSize: '32px', fontWeight: 400, fontFamily: "'Cormorant Garamond', serif" }}>
              Control <span style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)' }}>Center</span>
            </h1>
            </div>
            <div style={{ display: 'flex', gap: '2px', flexWrap: 'wrap' }}>
            {[
              { id: 'general', label: 'General & Profile' },
              { id: 'academics', label: 'Courses & Units' },
              { id: 'social', label: 'Social & Network' },
              { id: 'metrics', label: 'Activity & Metrics' },
              { id: 'security', label: 'Security & Sessions' },
              { id: 'ai', label: 'AI Twin Parameters' },
              { id: 'notifications', label: 'Notifications' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setStatusMessage(''); }}
                style={{
                  background: activeTab === tab.id ? 'rgba(255,255,255,0.08)' : 'transparent',
                  color: activeTab === tab.id ? '#fff' : 'rgba(255,255,255,0.5)',
                  border: '1px solid',
                  borderColor: activeTab === tab.id ? 'rgba(255,255,255,0.12)' : 'transparent',
                  borderRadius: '8px',
                  padding: '6px 10px',
                  fontSize: '13px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
            </div>
          </div>

          {statusMessage && (
            <div style={{ background: statusMessage.includes('Error') ? 'rgba(248, 113, 113, 0.1)' : 'rgba(46, 204, 113, 0.1)', border: '1px solid', borderColor: statusMessage.includes('Error') ? 'rgba(248, 113, 113, 0.2)' : 'rgba(46, 204, 113, 0.2)', borderRadius: '8px', padding: '14px 20px', color: statusMessage.includes('Error') ? '#f87171' : '#2ecc71', fontSize: '13px', marginBottom: '24px' }}>
              {statusMessage}
            </div>
          )}

          {loading ? (
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', padding: '40px 0', textAlign: 'center' }}>Loading user configuration...</div>
          ) : (
            <div style={activeTab === 'general' ? undefined : { display: 'grid', gridTemplateColumns: 'minmax(320px, 390px) minmax(0, 1fr)', gap: 22, alignItems: 'start' }}>
              {activeTab !== 'general' && <ProfileCard formData={formData} socialData={socialData} handleChange={handleChange} handleImageUpload={handleImageUpload} openSocialLinks={openSocialLinks} setActiveTab={setActiveTab} setStatusMessage={setStatusMessage} />}
              <div>
              {/* TAB 1: GENERAL & PROFILE */}
              {activeTab === 'general' && (
                <form onSubmit={e => handleSave(e, true)} style={{ display: 'grid', gridTemplateColumns: 'minmax(320px, 390px) minmax(0, 1fr)', gap: 22, alignItems: 'start' }}>
                  <ProfileCard formData={formData} socialData={socialData} handleChange={handleChange} handleImageUpload={handleImageUpload} openSocialLinks={openSocialLinks} setActiveTab={setActiveTab} setStatusMessage={setStatusMessage} />

                  <section style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                    <div style={dashboardCardStyle}>
                      <SectionEyebrow color="#fff">PROFILE DETAILS</SectionEyebrow>
                      <p style={{ margin: '8px 0 0', color: profileDetailsLocked ? '#f9a8d4' : '#85818e', fontSize: 12, lineHeight: 1.5 }}>
                        {profileDetailsLocked
                          ? `You can update these details again on ${new Date(profileDetailsEditableAt).toLocaleDateString()}.`
                          : 'You can edit these details now. After saving, they will be locked for 14 days.'}
                      </p>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 8 }}>
                        <SettingField label="Full Name">
                          <input value={formData.name} onChange={e => handleChange('name', e.target.value)} placeholder="Full name" disabled={profileDetailsLocked} style={profileDetailInputStyle} />
                        </SettingField>
                        <SettingField label="Age">
                          <input type="number" min="13" max="120" value={formData.age} onChange={e => handleChange('age', e.target.value)} placeholder="Not provided" disabled={profileDetailsLocked} style={profileDetailInputStyle} />
                        </SettingField>
                        <SettingField label="Country">
                          <input value={formData.country} onChange={e => handleChange('country', e.target.value)} placeholder="Your country" disabled={profileDetailsLocked} style={profileDetailInputStyle} />
                        </SettingField>
                        <SettingField label="Institute">
                          <input value={formData.institution} onChange={e => handleChange('institution', e.target.value)} placeholder="University or institution" disabled={profileDetailsLocked} style={profileDetailInputStyle} />
                        </SettingField>
                        <div style={{ gridColumn: '1 / -1' }}>
                          <SettingField label="Course of Study">
                            <input value={formData.courseOfStudy} onChange={e => handleChange('courseOfStudy', e.target.value)} placeholder="Course or field of study" disabled={profileDetailsLocked} style={profileDetailInputStyle} />
                          </SettingField>
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button type="submit" style={primaryBtnStyle}>Save Profile Changes</button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                      <ProfileStat icon={<CalendarDays size={16} />} label="JOIN DATE" value={formatJoinDate(joinedAt)} />
                      <ProfileStat icon={<Trophy size={16} />} label="HIGHEST BADGE" value={`Level ${formData.level ?? 0}`} />
                      <ProfileStat icon={<Pin size={16} />} label="PIN COUNT" value={pinCount} />
                    </div>
                    <div style={dashboardCardStyle}>
                      <SectionEyebrow color="#fff">INTERESTS</SectionEyebrow>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
                        {['Accountability partner(s)', 'Study buddy', 'A focus group/community', 'Professional networking'].map(interest => (
                          <button key={interest} type="button" onClick={() => toggleInterest(interest)} style={{ ...profileTagStyle, border: formData.interests.includes(interest) ? '1px solid #a78bfa' : '1px solid #34313f', background: formData.interests.includes(interest) ? 'rgba(167,139,250,0.16)' : '#111116', color: formData.interests.includes(interest) ? '#ddd6fe' : '#85818e', cursor: 'pointer' }}>
                            {interest}
                          </button>
                        ))}
                        {formData.interests.filter(interest => !['Accountability partner(s)', 'Study buddy', 'A focus group/community', 'Professional networking'].includes(interest)).map(interest => (
                          <button key={interest} type="button" onClick={() => toggleInterest(interest)} style={{ ...profileTagStyle, border: '1px solid #a78bfa', background: 'rgba(167,139,250,0.16)', color: '#ddd6fe', cursor: 'pointer' }}>{interest}</button>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                        <input value={newInterest} onChange={e => setNewInterest(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addInterest(); } }} placeholder="Add your own interest" style={{ ...inputStyle, flex: 1 }} />
                        <button type="button" onClick={addInterest} style={{ ...secondaryBtnStyle, padding: '8px 12px' }}>Add</button>
                      </div>
                    </div>
                    {sessionHistoryMaximized && (
                      <div
                        aria-hidden="true"
                        style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(5,5,8,0.82)', backdropFilter: 'blur(6px)' }}
                      />
                    )}
                    <div
                      style={{
                        ...dashboardCardStyle,
                        ...(sessionHistoryMaximized
                          ? { position: 'fixed', inset: 16, zIndex: 1000, overflowY: 'auto', maxHeight: 'calc(100vh - 32px)' }
                          : {}),
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                        <div>
                          <SectionEyebrow color="#fff">RECENT SESSIONS</SectionEyebrow>
                          <h3 style={{ margin: '7px 0 0', color: '#f7f6fb', fontSize: 20 }}>Recent Sessions</h3>
                          <span style={{ color: '#85818e', fontSize: 12 }}>Times shown in your local timezone</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                          {!sessionHistoryMinimized && (
                            <div style={{ display: 'flex', padding: 3, borderRadius: 10, background: '#0c0b10' }}>
                              <button
                                type="button"
                                onClick={() => setSessionHistoryFilter('room')}
                                aria-pressed={sessionHistoryFilter === 'room'}
                                style={sessionHistoryFilter === 'room' ? segmentActiveStyle : segmentStyle}
                              >
                                <Clock3 size={13} /> Focus room time
                              </button>
                              <button
                                type="button"
                                onClick={() => setSessionHistoryFilter('call')}
                                aria-pressed={sessionHistoryFilter === 'call'}
                                style={sessionHistoryFilter === 'call' ? segmentActiveStyle : segmentStyle}
                              >
                                <Video size={13} /> Audio & video calls
                              </button>
                            </div>
                          )}
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button
                              type="button"
                              aria-label={sessionHistoryMinimized ? 'Expand recent sessions' : 'Minimize recent sessions'}
                              title={sessionHistoryMinimized ? 'Expand' : 'Minimize'}
                              onClick={() => {
                                const nextMinimized = !sessionHistoryMinimized;
                                setSessionHistoryMinimized(nextMinimized);
                                if (nextMinimized) setSessionHistoryMaximized(false);
                              }}
                              style={{ ...secondaryBtnStyle, width: 34, height: 34, display: 'grid', placeItems: 'center', padding: 0 }}
                            >
                              {sessionHistoryMinimized ? <Plus size={16} /> : <Minus size={16} />}
                            </button>
                            <button
                              type="button"
                              aria-label={sessionHistoryMaximized ? 'Restore recent sessions' : 'Maximize recent sessions'}
                              title={sessionHistoryMaximized ? 'Restore' : 'Maximize'}
                              onClick={() => {
                                const nextMaximized = !sessionHistoryMaximized;
                                setSessionHistoryMaximized(nextMaximized);
                                if (nextMaximized) setSessionHistoryMinimized(false);
                              }}
                              style={{ ...secondaryBtnStyle, width: 34, height: 34, display: 'grid', placeItems: 'center', padding: 0 }}
                            >
                              {sessionHistoryMaximized ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                            </button>
                          </div>
                        </div>
                      </div>
                      {!sessionHistoryMinimized && (
                        <>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginTop: 22 }}>
                            <div style={{ position: 'relative', flex: '1 1 280px', maxWidth: 460 }}>
                              <Search size={15} style={{ position: 'absolute', top: '50%', left: 12, color: '#85818e', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                              <input
                                type="search"
                                value={sessionHistorySearch}
                                onChange={event => setSessionHistorySearch(event.target.value)}
                                onKeyDown={event => {
                                  if (event.key === 'Enter') event.preventDefault();
                                }}
                                aria-label="Search recent sessions by date"
                                placeholder="Search by date, e.g. December 7, 2026"
                                style={{ ...inputStyle, padding: '10px 12px 10px 36px', fontSize: 12 }}
                              />
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <span role="status" style={{ color: '#85818e', fontSize: 12 }}>
                                {visibleSessionHistory.length} {visibleSessionHistory.length === 1 ? 'session' : 'sessions'}
                              </span>
                              {sessionHistorySearch && (
                                <button
                                  type="button"
                                  onClick={() => setSessionHistorySearch('')}
                                  style={{ ...secondaryBtnStyle, padding: '7px 11px', fontSize: 12 }}
                                >
                                  Clear
                                </button>
                              )}
                            </div>
                          </div>
                          <div style={{ marginTop: 18 }}>
                            {sessionHistoryLoading ? (
                              <p style={{ margin: 0, color: '#85818e', fontSize: 13 }}>Loading session history...</p>
                            ) : sessionHistoryError ? (
                              <p role="alert" style={{ margin: 0, color: '#f87171', fontSize: 13 }}>{sessionHistoryError}</p>
                            ) : groupedSessionHistory.size === 0 ? (
                              <p style={{ margin: 0, color: '#85818e', fontSize: 13 }}>
                                {normalizedSessionSearch
                                  ? 'No sessions match that date. Try another date or clear the search.'
                                  : sessionHistoryFilter === 'room'
                                    ? 'No focus room sessions recorded yet.'
                                    : 'No audio or video calls recorded yet.'}
                              </p>
                            ) : (
                              Array.from(groupedSessionHistory, ([date, sessions]) => (
                                <div key={date} style={{ marginBottom: 20 }}>
                                  <div style={{ marginBottom: 8, color: '#a7a2b0', fontSize: 11, fontWeight: 700 }}>{date}</div>
                                  {sessions.map(session => <SessionRow key={session.id} session={session} />)}
                                </div>
                              ))
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  </section>
                </form>
              )}

              {/* TAB 2: COURSES & UNITS */}
              {activeTab === 'academics' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Manage Enrolled Courses & Units</h3>
                    
                    {/* Add Course Form */}
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', alignItems: 'center' }}>
                      <input 
                        type="text" 
                        placeholder="New Course Name (e.g., Computer Science)..." 
                        value={newCourseName} 
                        onChange={e => setNewCourseName(e.target.value)} 
                        style={{ ...inputStyle, flex: '1 1 360px', minWidth: 0, maxWidth: 520, padding: '8px 12px' }}
                      />
                      <button type="button" onClick={handleAddCourse} style={{ ...primaryBtnStyle, flex: '0 0 110px', padding: '8px 12px', background: '#F7F3F5', color: '#000', whiteSpace: 'nowrap' }}>Add Course</button>
                    </div>

                    {courses.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>No courses added yet.</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {courses.map(course => (
                          <div key={course.id} style={{ background: '#19191d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 600 }}>{course.name}</h4>
                              <ShredButton onClick={event => handleRemoveCourse(course, event.currentTarget)} label="Shred" />
                            </div>

                            {/* Units List */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px', paddingLeft: '12px', borderLeft: '2px solid rgba(255,255,255,0.1)' }}>
                              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', fontWeight: 700 }}>Units / Modules:</span>
                              {course.units.length === 0 ? (
                                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>No units added to this course.</span>
                              ) : (
                                course.units.map(unit => (
                                  <div key={unit.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                                    <span>• {unit.name}</span>
                                    <button type="button" onClick={() => handleRemoveUnit(course.id, unit.id)} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '11px', cursor: 'pointer' }}>Delete</button>
                                  </div>
                                ))
                              )}
                            </div>

                            {/* Add Unit Inline */}
                            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                              <input 
                                type="text" 
                                placeholder="Add unit/module name..." 
                                value={selectedCourseId === course.id ? newUnitName : ''} 
                                onFocus={() => setSelectedCourseId(course.id)}
                                onChange={e => setNewUnitName(e.target.value)} 
                                style={{ ...inputStyle, flex: '1 1 280px', minWidth: 0, maxWidth: 420, padding: '8px 12px', fontSize: '12px' }}
                              />
                              <button type="button" onClick={(e) => handleAddUnit(course.id, e)} style={{ ...primaryBtnStyle, flex: '0 0 90px', padding: '8px 12px', background: '#FFFBFD', color: '#000', fontSize: '12px', whiteSpace: 'nowrap' }}>Add Unit</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Learning Preferences</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                      <SettingField label="Preferred Courses">
                        <input value={formData.preferredCourses} onChange={e => handleChange('preferredCourses', e.target.value)} placeholder="e.g. data science, algorithms" style={inputStyle} />
                        <span style={helpTextStyle}>Your signup field and enrolled courses are also used to tailor AI study suggestions.</span>
                      </SettingField>
                      <SettingField label="Daily Study Target (minutes)">
                        <input type="number" min="5" max="480" value={formData.dailyStudyTarget} onChange={e => handleChange('dailyStudyTarget', e.target.value)} style={inputStyle} aria-describedby="daily-target-help" />
                        <span id="daily-target-help" style={helpTextStyle}>Time is counted while you are signed in and the MindBridge tab is visible.</span>
                      </SettingField>
                      <SettingField label="Study Reminder Schedule">
                        <button type="button" onClick={openSchedulePicker} style={{ ...inputStyle, textAlign: 'left', cursor: 'pointer' }}>
                          {formatSchedule(formData.studyReminderSchedule)}
                        </button>
                        <span style={helpTextStyle}>At this local time, MindBridge will show an alert and play a sound while the student portal is open.</span>
                      </SettingField>
                      <SettingField label="Learning Goals">
                        <textarea value={formData.learningGoals} onChange={e => handleChange('learningGoals', e.target.value)} placeholder="e.g. Finish two statistics modules and review key concepts" rows={3} style={{ ...inputStyle, resize: 'vertical', minHeight: 84 }} />
                      </SettingField>
                      <div style={{ gridColumn: '1 / -1', padding: 16, border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, background: 'rgba(255,255,255,0.02)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                          <div>
                            <strong style={{ color: '#fff', fontSize: 13 }}>Today’s Study Progress</strong>
                            <p style={{ margin: '4px 0 0', color: 'rgba(255,255,255,0.45)', fontSize: 11 }}>
                              {formatStudyDuration(studiedSecondsToday)} of {formData.dailyStudyTarget} min
                            </p>
                          </div>
                          <span style={{ color: dailyTargetReached ? '#4ade80' : '#c4b5fd', fontSize: 12, fontWeight: 700 }}>
                            {dailyTargetReached ? 'Target achieved' : `${dailyTargetProgress}%`}
                          </span>
                        </div>
                        <div role="progressbar" aria-label="Daily study target progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={dailyTargetProgress} style={{ height: 7, overflow: 'hidden', borderRadius: 8, background: 'rgba(255,255,255,0.08)' }}>
                          <div style={{ width: `${dailyTargetProgress}%`, height: '100%', borderRadius: 8, background: dailyTargetReached ? '#4ade80' : '#c4b5fd', transition: 'width 250ms ease' }} />
                        </div>
                        {studyActivityError ? (
                          <p role="alert" style={{ margin: '9px 0 0', color: '#f87171', fontSize: 11 }}>{studyActivityError}</p>
                        ) : (
                          <p role="status" style={{ margin: '9px 0 0', color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>
                            {dailyTargetReached
                              ? formData.learningGoals.trim()
                                ? `Goal achieved: ${formData.learningGoals.trim()}`
                                : 'Daily study target achieved. Great work!'
                              : `${formatStudyDuration(remainingStudySeconds)} remaining${formData.learningGoals.trim() ? ` to achieve: ${formData.learningGoals.trim()}` : ' to reach your daily target'}.`}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={handleSave} style={{ ...primaryBtnStyle, background: '#FFFBFD', color: '#000' }}>Save Academic Structure</button>
                  </div>
                </div>
              )}

              {/* TAB 3: SOCIAL & NETWORK */}
              {activeTab === 'social' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Connection Preferences</h3>
                    <ToggleRow label="Find Classmates" description="Let learners in your courses or institution find you." checked={formData.findClassmates} onChange={value => handleChange('findClassmates', value)} />
                    <ToggleRow label="Allow Connection Requests" description="Allow other learners to follow or connect with you." checked={formData.allowConnections} onChange={value => handleChange('allowConnections', value)} />
                    <ToggleRow label="Show Online Status" description="Live presence is not available yet, so your status is not shown to other learners." checked={formData.onlineStatus} onChange={value => handleChange('onlineStatus', value)} />
                    <ToggleRow label="Team Room Invitations" description="Room invitation delivery is not available yet; this preference is saved for when it is supported." checked={formData.teamRoomInvitations} onChange={value => handleChange('teamRoomInvitations', value)} />
                    <SettingField label="Profile Visibility">
                      <select value={formData.profileVisibility} onChange={e => handleChange('profileVisibility', e.target.value)} style={inputStyle}>
                        <option value="private">Only me</option><option value="classmates">Classmates</option><option value="everyone">Everyone</option>
                      </select>
                    </SettingField>
                    <SettingField label="Direct Messages">
                      <select value={formData.directMessages} onChange={e => handleChange('directMessages', e.target.value)} style={inputStyle}>
                        <option value="nobody">Nobody</option><option value="classmates">Classmates and teammates</option><option value="everyone">Everyone</option>
                      </select>
                      <p style={{ margin: '7px 0 0', color: 'rgba(255,255,255,0.45)', fontSize: 11 }}>
                        Private messaging is not available yet. This preference is saved but does not enable messaging.
                      </p>
                    </SettingField>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                      <button type="button" onClick={handleSaveSocialPreferences} disabled={isSavingSocialPreferences} style={{ ...primaryBtnStyle, opacity: isSavingSocialPreferences ? 0.6 : 1 }}>
                        {isSavingSocialPreferences ? 'Saving...' : 'Save connection preferences'}
                      </button>
                    </div>
                  </div>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Pin Accounts</h3>
                    <p style={{ margin: '-12px 0 16px', color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>
                      Search learners who have chosen to be discoverable. Pin accounts to keep them easy to find.
                    </p>
                    <form onSubmit={handleUserSearch} style={{ display: 'flex', gap: 10 }}>
                      <input
                        value={pinSearch}
                        onChange={e => setPinSearch(e.target.value)}
                        placeholder="Search learner names"
                        aria-label="Search learner accounts"
                        style={{ ...inputStyle, flex: 1 }}
                      />
                      <button type="submit" disabled={pinSearchLoading} style={{ ...primaryBtnStyle, padding: '10px 16px', opacity: pinSearchLoading ? 0.6 : 1 }}>
                        {pinSearchLoading ? 'Searching...' : 'Search'}
                      </button>
                    </form>
                    {pinSearchMessage && (
                      <p role="status" style={{ margin: '10px 0 0', color: '#f9a8d4', fontSize: 12 }}>
                        {pinSearchMessage}
                      </p>
                    )}
                    {pinSearchResults.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
                        {pinSearchResults.map(user => {
                          const isPinned = pinnedUsers.some(pinnedUser => pinnedUser.id === user.id);
                          const isFavorite = socialData.favorites.some(favorite => favorite.id === user.id);
                          const relationshipStatus = user.relationshipStatus || 'none';
                          const socialActionDisabled = socialActionUserId === user.id;
                          return (
                            <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, padding: '12px', borderRadius: 10, background: '#19191d' }}>
                              <span style={{ color: '#fff', fontSize: 13 }}>{user.name} <span style={{ color: '#85818e' }}>· Level {user.level ?? 0}</span></span>
                              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                                {relationshipStatus === 'requested_you' ? (
                                  <>
                                    <button type="button" disabled={socialActionDisabled || !formData.allowConnections} onClick={() => handleSocialAction('accept_request', user.id)} style={{ ...secondaryBtnStyle, padding: '7px 10px', opacity: socialActionDisabled || !formData.allowConnections ? 0.6 : 1 }}>Accept</button>
                                    <button type="button" disabled={socialActionDisabled} onClick={() => handleSocialAction('decline_request', user.id)} style={{ ...secondaryBtnStyle, padding: '7px 10px', opacity: socialActionDisabled ? 0.6 : 1 }}>Decline</button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    disabled={socialActionDisabled || (relationshipStatus === 'none' && user.canConnect === false)}
                                    onClick={() => handleSocialAction(
                                      relationshipStatus === 'following' || relationshipStatus === 'request_sent'
                                        ? 'unfollow'
                                        : 'request_connection',
                                      user.id
                                    )}
                                    style={{ ...secondaryBtnStyle, padding: '7px 10px', opacity: socialActionDisabled || (relationshipStatus === 'none' && user.canConnect === false) ? 0.6 : 1 }}
                                  >
                                    {relationshipStatus === 'following'
                                      ? 'Unfollow'
                                      : relationshipStatus === 'request_sent'
                                        ? 'Cancel request'
                                        : user.canConnect === false
                                          ? 'Requests closed'
                                          : relationshipStatus === 'follows_you'
                                            ? 'Follow back'
                                            : 'Connect'}
                                  </button>
                                )}
                                <button type="button" disabled={socialActionDisabled} onClick={() => handleSocialAction(isFavorite ? 'remove_favorite' : 'add_favorite', user.id)} style={{ ...secondaryBtnStyle, padding: '7px 10px', color: isFavorite ? '#f9a8d4' : '#fff', opacity: socialActionDisabled ? 0.6 : 1 }}>
                                  {isFavorite ? 'Favorited' : 'Favorite'}
                                </button>
                                <button type="button" disabled={socialActionDisabled} onClick={() => handleSocialAction('block', user.id)} style={{ ...secondaryBtnStyle, padding: '7px 10px', opacity: socialActionDisabled ? 0.6 : 1 }}>Block</button>
                                <button type="button" disabled={pinActionUserId === user.id} onClick={() => handleTogglePin(user)} style={{ ...secondaryBtnStyle, padding: '7px 10px', color: isPinned ? '#f9a8d4' : '#fff', opacity: pinActionUserId === user.id ? 0.6 : 1 }}>
                                  {pinActionUserId === user.id ? 'Saving...' : isPinned ? 'Unpin account' : 'Pin account'}
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                    {!pinSearchLoading && pinSearch.trim().length >= 2 && pinSearchResults.length === 0 && !pinSearchMessage && (
                      <p style={{ margin: '12px 0 0', color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>No learner accounts found.</p>
                    )}
                    <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: 8, margin: 0, color: '#fff', fontSize: 13 }}>
                          Pinned Accounts
                          <span style={{ color: '#e9d5ff', fontSize: 22, fontWeight: 800, lineHeight: 1 }}>{pinnedUsers.length}</span>
                        </h4>
                        <button
                          type="button"
                          disabled={pinnedUsers.length === 0}
                          onClick={() => setShowPinnedAccounts(current => !current)}
                          style={{ ...secondaryBtnStyle, padding: '7px 10px', fontSize: 12, opacity: pinnedUsers.length === 0 ? 0.45 : 1, cursor: pinnedUsers.length === 0 ? 'not-allowed' : 'pointer' }}
                        >
                          {showPinnedAccounts ? 'Less' : 'More'}
                        </button>
                      </div>
                      {pinnedUsersLoading ? (
                        <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>Loading pinned accounts...</span>
                      ) : pinnedUsers.length === 0 ? (
                        <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>No pinned accounts yet.</span>
                      ) : showPinnedAccounts ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {pinnedUsers.map(user => (
                            <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 10, background: '#19191d' }}>
                              <span style={{ color: '#fff', fontSize: 13 }}>{user.name}</span>
                              <button type="button" disabled={pinActionUserId === user.id} onClick={() => handleTogglePin(user)} style={{ background: 'transparent', border: 'none', color: '#f9a8d4', fontSize: 11, cursor: 'pointer' }}>
                                Unpin
                              </button>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  {socialError && (
                    <div role="alert" style={{ ...cardStyle, padding: 16, color: '#f87171', fontSize: 12 }}>
                      {socialError}
                    </div>
                  )}
                  {socialLoading ? (
                    <div role="status" style={{ ...cardStyle, padding: 20, color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>
                      Loading your social connections...
                    </div>
                  ) : (
                    <>
                      <section style={{ ...cardStyle, padding: 24 }} aria-labelledby="social-requests-heading">
                        <div style={{ marginBottom: 16 }}>
                          <h3 id="social-requests-heading" style={{ margin: 0, color: '#f4f4f5', fontSize: 15, fontWeight: 600 }}>Requests</h3>
                          <p style={{ margin: '5px 0 0', color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>
                            Review connection requests you’ve received or sent.
                          </p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
                          <SocialListSection
                            title="Connection requests"
                            count={socialData.incomingRequests.length}
                            description="Waiting for your response"
                            emptyMessage="No pending connection requests."
                          >
                            {!formData.allowConnections && (
                              <p style={{ margin: '0 0 10px', color: 'rgba(255,255,255,0.45)', fontSize: 11 }}>
                                Enable connection requests to accept these. You can still decline them.
                              </p>
                            )}
                            {socialData.incomingRequests.map(user => (
                              <SocialListRow key={user.id} user={user}>
                                <button type="button" disabled={socialActionUserId === user.id || !formData.allowConnections} onClick={() => handleSocialAction('accept_request', user.id)} style={{ ...secondaryBtnStyle, padding: '6px 10px', fontSize: 12, opacity: socialActionUserId === user.id || !formData.allowConnections ? 0.6 : 1 }}>Accept</button>
                                <button type="button" disabled={socialActionUserId === user.id} onClick={() => handleSocialAction('decline_request', user.id)} style={{ ...secondaryBtnStyle, padding: '6px 10px', fontSize: 12, opacity: socialActionUserId === user.id ? 0.6 : 1 }}>Decline</button>
                              </SocialListRow>
                            ))}
                          </SocialListSection>
                          <SocialListSection
                            title="Requests sent"
                            count={socialData.outgoingRequests.length}
                            description="Awaiting a response"
                            emptyMessage="You have no pending requests."
                          >
                            {socialData.outgoingRequests.map(user => (
                              <SocialListRow key={user.id} user={user}>
                                <button type="button" disabled={socialActionUserId === user.id} onClick={() => handleSocialAction('unfollow', user.id)} style={{ ...secondaryBtnStyle, padding: '6px 10px', fontSize: 12, opacity: socialActionUserId === user.id ? 0.6 : 1 }}>Cancel request</button>
                              </SocialListRow>
                            ))}
                          </SocialListSection>
                        </div>
                      </section>

                      <section style={{ ...cardStyle, padding: 24 }} aria-labelledby="social-network-heading">
                        <div style={{ marginBottom: 16 }}>
                          <h3 id="social-network-heading" style={{ margin: 0, color: '#f4f4f5', fontSize: 15, fontWeight: 600 }}>Your network</h3>
                          <p style={{ margin: '5px 0 0', color: 'rgba(255,255,255,0.45)', fontSize: 12 }}>
                            Manage the learners and accounts connected to your profile.
                          </p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))', gap: 12 }}>
                          <SocialListSection
                            title="Followers"
                            count={socialData.followers.length}
                            description="Learners following you"
                            emptyMessage="No followers yet."
                          >
                            {socialData.followers.map(user => (
                              <SocialListRow key={user.id} user={user}>
                                <button type="button" disabled={socialActionUserId === user.id} onClick={() => handleSocialAction('remove_follower', user.id)} style={{ ...secondaryBtnStyle, padding: '6px 10px', fontSize: 12, opacity: socialActionUserId === user.id ? 0.6 : 1 }}>Remove</button>
                              </SocialListRow>
                            ))}
                          </SocialListSection>
                          <SocialListSection
                            title="Following"
                            count={socialData.following.length}
                            description="Accounts you follow"
                            emptyMessage="You are not following anyone yet."
                          >
                            {socialData.following.map(user => (
                              <SocialListRow key={user.id} user={user}>
                                <button type="button" disabled={socialActionUserId === user.id} onClick={() => handleSocialAction('unfollow', user.id)} style={{ ...secondaryBtnStyle, padding: '6px 10px', fontSize: 12, opacity: socialActionUserId === user.id ? 0.6 : 1 }}>Unfollow</button>
                              </SocialListRow>
                            ))}
                          </SocialListSection>
                          <SocialListSection
                            title="Favorite users"
                            count={socialData.favorites.length}
                            description="Accounts saved as favorites"
                            emptyMessage="No favorite users added."
                          >
                            {socialData.favorites.map(user => (
                              <SocialListRow key={user.id} user={user}>
                                <button type="button" disabled={socialActionUserId === user.id} onClick={() => handleSocialAction('remove_favorite', user.id)} style={{ ...secondaryBtnStyle, padding: '6px 10px', fontSize: 12, opacity: socialActionUserId === user.id ? 0.6 : 1 }}>Remove</button>
                              </SocialListRow>
                            ))}
                          </SocialListSection>
                          <SocialListSection
                            title="Blocked users"
                            count={socialData.blocked.length}
                            description="Accounts you have blocked"
                            emptyMessage="No blocked users."
                          >
                            {socialData.blocked.map(user => (
                              <SocialListRow key={user.id} user={user} muted>
                                <button type="button" disabled={socialActionUserId === user.id} onClick={() => handleSocialAction('unblock', user.id)} style={{ ...secondaryBtnStyle, padding: '6px 10px', fontSize: 12, color: '#86efac', opacity: socialActionUserId === user.id ? 0.6 : 1 }}>Unblock</button>
                              </SocialListRow>
                            ))}
                          </SocialListSection>
                        </div>
                      </section>
                    </>
                  )}
                </div>
              )}

              {/* TAB 4: ACTIVITY & METRICS */}
              {activeTab === 'metrics' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ ...dashboardCardStyle, padding: 26, background: 'radial-gradient(ellipse at top right, rgba(167,139,250,0.15), transparent 55%), #111116' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                      <div style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', flexShrink: 0, borderRadius: 14, color: '#c4b5fd', background: 'rgba(167,139,250,0.13)', border: '1px solid rgba(167,139,250,0.2)' }}>
                        <Activity size={21} />
                      </div>
                      <div>
                        <h2 style={{ margin: '6px 0 5px', color: '#f7f6fb', fontSize: 21, fontWeight: 600 }}>Activity & performance</h2>
                        <p style={{ maxWidth: 540, margin: 0, color: '#85818e', fontSize: 12, lineHeight: 1.6 }}>
                          A summary of your study activity and learning progress.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={cardStyle}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginBottom: 18 }}>
                      <div>
                        <h3 style={{ ...cardHeaderStyle, marginBottom: 6 }}>Your activity</h3>
                        <p style={{ margin: 0, color: '#777380', fontSize: 12 }}>Study time, achievements, and performance.</p>
                      </div>
                    </div>
                    {metricsLoading ? (
                      <p role="status" style={{ margin: 0, padding: '22px 0', color: '#85818e', fontSize: 12 }}>Loading activity metrics...</p>
                    ) : metricsError ? (
                      <div role="alert" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', padding: 14, border: '1px solid rgba(248,113,113,0.2)', borderRadius: 10, background: 'rgba(248,113,113,0.05)' }}>
                        <span style={{ color: '#fca5a5', fontSize: 12 }}>{metricsError}</span>
                        <button type="button" onClick={loadActivityMetrics} style={{ ...secondaryBtnStyle, padding: '7px 12px' }}>Retry</button>
                      </div>
                    ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(235px, 1fr))', gap: 12 }}>
                      <ActivityProgressRing icon={Clock3} label="Active study" value={`${metrics.hoursSpent} hrs`} detail="Total tracked learning time" accent="#a78bfa" />
                      <ActivityProgressRing icon={Award} label="Achievements" value={metrics.achievements.length} detail="Milestones unlocked" accent="#fbbf24" />
                      <ActivityProgressRing icon={BookOpen} label="Questions" value={metrics.questionsAnswered || 0} detail="Questions answered" accent="#60a5fa" />
                      <ActivityProgressRing icon={CheckCircle2} label="Answer accuracy" value={`${metrics.correctAnswerRate || 0}%`} detail="Correct answers" accent="#34d399" progress={metrics.correctAnswerRate} />
                      <ActivityProgressRing icon={Flame} label="Current streak" value={`${metrics.currentStreak || 0} days`} detail="Consecutive study days" accent="#fb923c" />
                      <ActivityProgressRing icon={Sparkles} label="Longest streak" value={`${metrics.longestStreak || 0} days`} detail="Your personal best" accent="#f472b6" />
                      <ActivityProgressRing icon={Zap} label="XP earned" value={metrics.xp || 0} detail="Experience points" accent="#facc15" />
                      <ActivityProgressRing icon={Swords} label="Battles" value={metrics.battlesCompleted || 0} detail="Completed study battles" accent="#f87171" />
                      <ActivityProgressRing icon={Trophy} label="Battle record" value={`${metrics.battleWins || 0} / ${metrics.battleLosses || 0}`} detail="Wins / losses" accent="#c084fc" />
                      <ActivityProgressRing icon={Target} label="Course progress" value={`${metrics.courseProgress || 0}%`} detail="Overall completion" accent="#2dd4bf" progress={metrics.courseProgress} />
                      <ActivityProgressRing icon={Gauge} label="Quiz performance" value={`${metrics.quizPerformance || 0}%`} detail="Average quiz score" accent="#818cf8" progress={metrics.quizPerformance} />
                    </div>
                    )}
                    <p style={{ margin: '16px 0 0', color: '#696673', fontSize: 10, lineHeight: 1.5 }}>
                      Study time is tracked while the student portal is open and visible. Other metrics appear as activity is recorded.
                    </p>
                  </div>

                  <div style={cardStyle}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                      <div style={{ width: 38, height: 38, display: 'grid', placeItems: 'center', flexShrink: 0, borderRadius: 12, color: '#93c5fd', background: 'rgba(96,165,250,0.1)' }}>
                        <Users size={18} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ ...cardHeaderStyle, marginBottom: 6 }}>Progress visibility</h3>
                        <fieldset style={{ margin: 0, padding: 0, border: 0 }}>
                          <legend style={{ marginBottom: 8, color: '#e7e5eb', fontSize: 13, fontWeight: 600 }}>Who can see your learning progress?</legend>
                          <p style={{ margin: '0 0 14px', color: '#85818e', fontSize: 11, lineHeight: 1.5 }}>This controls who can view progress on your profile.</p>
                          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: 8 }}>
                            {[
                              { value: 'private', label: 'Only me' },
                              { value: 'connections', label: 'Connections' },
                              { value: 'everyone', label: 'Everyone' },
                            ].map(option => {
                              const selected = formData.progressVisibility === option.value;
                              return (
                                <label
                                  key={option.value}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    minHeight: 42,
                                    padding: '0 12px',
                                    border: `1px solid ${selected ? 'rgba(167,139,250,0.55)' : 'rgba(255,255,255,0.1)'}`,
                                    borderRadius: 9,
                                    background: selected ? 'rgba(167,139,250,0.1)' : 'rgba(255,255,255,0.02)',
                                    color: selected ? '#e9ddff' : '#aaa6b3',
                                    fontSize: 11,
                                    cursor: 'pointer',
                                  }}
                                >
                                  <input
                                    type="radio"
                                    name="progressVisibility"
                                    value={option.value}
                                    checked={selected}
                                    onChange={() => handleProgressVisibilityChange(option.value)}
                                    style={{ accentColor: '#a78bfa', margin: 0 }}
                                  />
                                  {option.label}
                                </label>
                              );
                            })}
                          </div>
                        </fieldset>
                      </div>
                    </div>
                  </div>

                  <div style={cardStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                      <div style={{ width: 38, height: 38, display: 'grid', placeItems: 'center', borderRadius: 12, color: '#fbbf24', background: 'rgba(251,191,36,0.1)' }}>
                        <Trophy size={18} />
                      </div>
                      <div>
                        <h3 style={{ ...cardHeaderStyle, margin: 0 }}>Unlocked achievements</h3>
                        <span style={{ color: '#777380', fontSize: 11 }}>{metrics.achievements.length} milestone{metrics.achievements.length === 1 ? '' : 's'} earned</span>
                      </div>
                    </div>
                    {metrics.achievements.length === 0 ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 16, border: '1px dashed rgba(255,255,255,0.12)', borderRadius: 14, background: 'rgba(255,255,255,0.02)' }}>
                        <div style={{ width: 42, height: 42, display: 'grid', placeItems: 'center', flexShrink: 0, borderRadius: '50%', color: '#a78bfa', background: 'rgba(167,139,250,0.1)' }}>
                          <Award size={19} />
                        </div>
                        <div>
                          <strong style={{ display: 'block', marginBottom: 4, color: '#e7e5eb', fontSize: 13 }}>No achievements yet</strong>
                          <span style={{ color: '#85818e', fontSize: 11, lineHeight: 1.5 }}>Achievements will appear here as you complete learning activities.</span>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                        {metrics.achievements.map((ach, idx) => (
                          <div key={ach.id || idx} style={{ background: '#19191d', border: '1px solid rgba(255,255,255,0.06)', padding: '14px 16px', borderRadius: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                            <span style={{ fontSize: 22 }} aria-hidden="true">{ach.icon || '🏆'}</span>
                            <div style={{ minWidth: 0 }}>
                              <span style={{ display: 'block', color: '#f4f2f7', fontSize: 12, fontWeight: 600 }}>{ach.title || ach.name || 'Achievement'}</span>
                              <span style={{ display: 'block', marginTop: 4, color: '#777380', fontSize: 10 }}>{ach.date || ach.description || 'Unlocked'}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={cardStyle}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                      <div style={{ width: 38, height: 38, display: 'grid', placeItems: 'center', borderRadius: 12, color: '#34d399', background: 'rgba(52,211,153,0.1)' }}>
                        <Users size={18} />
                      </div>
                      <div>
                        <h3 style={{ ...cardHeaderStyle, margin: 0 }}>Focus partners</h3>
                        <span style={{ color: '#777380', fontSize: 11 }}>Study with classmates</span>
                      </div>
                    </div>
                    {metrics.focusPartners.length === 0 ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap', padding: 16, border: '1px dashed rgba(255,255,255,0.12)', borderRadius: 14, background: 'rgba(255,255,255,0.02)' }}>
                        <div>
                          <strong style={{ display: 'block', marginBottom: 4, color: '#e7e5eb', fontSize: 13 }}>No focus partners yet</strong>
                          <span style={{ color: '#85818e', fontSize: 11 }}>Find classmates to study with.</span>
                        </div>
                        <button type="button" onClick={() => setActiveTab('social')} style={{ ...secondaryBtnStyle, padding: '8px 12px', color: '#c4b5fd', borderColor: 'rgba(167,139,250,0.25)' }}>Find classmates</button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {metrics.focusPartners.map((partner, idx) => (
                          <div key={partner.id || idx} style={{ background: '#19191d', border: '1px solid rgba(255,255,255,0.06)', padding: '14px 16px', borderRadius: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                            <span style={{ fontSize: 13, fontWeight: 500, color: '#f4f2f7' }}>👥 {partner.name || 'Study partner'}</span>
                            <span style={{ fontSize: 10, color: '#34d399', background: 'rgba(52,211,153,0.1)', padding: '5px 8px', borderRadius: 20 }}>{partner.status || 'Active'}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: SECURITY */}
              {activeTab === 'security' && (
                <SecuritySettingsPanel />
              )}

              {/* TAB 6: AI CONFIGURATION */}
              {activeTab === 'ai' && (
                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>AI Twin preferences</h3>
                    <p style={{ ...helpTextStyle, margin: '-10px 0 24px' }}>
                      Choose how your AI Twin explains concepts and recommends what to study next. Saved preferences are used in progress reviews, focus plans, and revision quizzes.
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <SettingField label="AI Twin name" description="This name appears on your AI Twin dashboard.">
                        <input value={formData.aiTwinName} onChange={e => handleChange('aiTwinName', e.target.value)} maxLength={80} required style={inputStyle} />
                      </SettingField>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                        <SettingField label="Personality" description="Choose the tone used in guidance.">
                          <select value={formData.aiPersonality} onChange={e => handleChange('aiPersonality', e.target.value)} style={inputStyle}>
                            <option value="friendly">Friendly</option>
                            <option value="direct">Direct</option>
                            <option value="patient">Patient</option>
                            <option value="challenging">Challenging</option>
                          </select>
                        </SettingField>
                        <SettingField label="Response detail" description="Set how much explanation each response includes.">
                          <select value={formData.aiResponseDetail} onChange={e => handleChange('aiResponseDetail', e.target.value)} style={inputStyle}>
                            <option value="concise">Concise</option>
                            <option value="balanced">Balanced</option>
                            <option value="detailed">Detailed</option>
                          </select>
                        </SettingField>
                        <SettingField label="Teaching style" description="Choose the kind of practice that works best for you.">
                          <select value={formData.aiTeachingStyle} onChange={e => handleChange('aiTeachingStyle', e.target.value)} style={inputStyle}>
                            <option value="examples">Examples</option>
                            <option value="step-by-step">Step by step</option>
                            <option value="questions">Guided questions</option>
                            <option value="summaries">Summaries</option>
                          </select>
                        </SettingField>
                        <SettingField label="Difficulty" description="Adaptive difficulty uses recorded quiz results when personalization and progress tracking are enabled.">
                          <select value={formData.aiDifficulty} onChange={e => handleChange('aiDifficulty', e.target.value)} style={inputStyle}>
                            <option value="adaptive">Adaptive</option>
                            <option value="beginner">Beginner</option>
                            <option value="advanced">Advanced</option>
                          </select>
                        </SettingField>
                      </div>
                      <SettingField label="Guidance depth" description="Set how much structure the AI Twin includes in a focus plan.">
                        <select value={formData.aiAssistanceLevel} onChange={e => handleChange('aiAssistanceLevel', e.target.value)} style={inputStyle}>
                          <option value="low">Hints and prompts</option>
                          <option value="balanced">Step-by-step plan</option>
                          <option value="high">In-depth guidance</option>
                        </select>
                      </SettingField>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                        <SettingField label="Preferred subjects" description="Separate multiple subjects with commas.">
                          <input value={formData.aiPreferredSubjects} onChange={e => handleChange('aiPreferredSubjects', e.target.value)} placeholder="e.g. Biology, Statistics" maxLength={500} style={inputStyle} />
                        </SettingField>
                        <SettingField label="Topics to prioritize" description="Used in personalized focus plans. Separate multiple topics with commas.">
                          <input value={formData.aiWeakTopics} onChange={e => handleChange('aiWeakTopics', e.target.value)} placeholder="e.g. Cell division, Probability" maxLength={500} style={inputStyle} />
                        </SettingField>
                        <SettingField label="Quiz question format" description="Used when the AI Twin creates revision quizzes.">
                          <select value={formData.aiQuizPreference} onChange={e => handleChange('aiQuizPreference', e.target.value)} style={inputStyle}>
                            <option value="mixed">Mixed questions</option>
                            <option value="multiple-choice">Multiple choice</option>
                            <option value="short-answer">Short answer</option>
                          </select>
                        </SettingField>
                        <SettingField label="Revision reminders" description="Choose how often to receive study reminders.">
                          <select value={formData.aiReminderFrequency} onChange={e => handleChange('aiReminderFrequency', e.target.value)} style={inputStyle}>
                            <option value="never">Never</option>
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                          </select>
                        </SettingField>
                      </div>
                      <SettingField label="Preferred language" description="Recommendations and generated quizzes use this language.">
                        <select value={formData.aiLanguage} onChange={e => handleChange('aiLanguage', e.target.value)} style={inputStyle}>
                          <option>English</option>
                          <option>French</option>
                          <option>Spanish</option>
                          <option>Swahili</option>
                        </select>
                      </SettingField>
                      <ToggleRow
                        label="Use study history for personalization"
                        description="Use recorded quiz results and your priority topics to tailor recommendations."
                        checked={formData.aiPersonalization}
                        onChange={value => handleChange('aiPersonalization', value)}
                      />
                      <ToggleRow
                        label="Allow progress tracking"
                        description="Include recorded progress metrics in AI Twin reviews and recommendations."
                        checked={formData.aiProgressTracking}
                        onChange={value => handleChange('aiProgressTracking', value)}
                      />
                      <ToggleRow
                        label="Automatic library summaries"
                        description="Summarize a document when you open it. You can still request a summary manually when this is off."
                        checked={formData.autoSaveNotes}
                        onChange={value => handleChange('autoSaveNotes', value)}
                      />
                      <button type="button" onClick={resetAITwinPreferences} disabled={isSavingAITwin} style={{ ...secondaryBtnStyle, alignSelf: 'flex-start', opacity: isSavingAITwin ? 0.6 : 1 }}>
                        {statusMessage === 'Resetting AI Twin preferences...' ? 'Resetting...' : 'Reset AI Twin preferences'}
                      </button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" disabled={isSavingAITwin} style={{ ...primaryBtnStyle, background: ' #FFFBFD ', color: '#000', opacity: isSavingAITwin ? 0.6 : 1 }}>
                      {isSavingAITwin ? 'Saving...' : 'Save AI settings'}
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 7: NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, marginBottom: 4 }}>
                      <div>
                        <h3 style={{ ...cardHeaderStyle, marginBottom: 6 }}>Notification preferences</h3>
                        <p style={{ margin: 0, color: 'rgba(255,255,255,0.42)', fontSize: 12, lineHeight: 1.5 }}>
                          Choose what MindBridge should tell you and where you want to receive it.
                        </p>
                      </div>
                    </div>
                    <ToggleRow label="Enable notifications" description="Master switch for in-app study, activity, and platform alerts." checked={formData.notifications} onChange={value => handleChange('notifications', value)} />
                  </div>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Alerts</h3>
                    <ToggleRow label="Study reminders" description="Scheduled reminders and confirmation when you reach your daily target." checked={formData.studyRemindersEnabled} onChange={value => handleChange('studyRemindersEnabled', value)} />
                    <ToggleRow label="Assignments and deadlines" description="Upcoming work, due-date changes, and overdue task reminders." checked={formData.assignmentAlerts} onChange={value => handleChange('assignmentAlerts', value)} />
                    <ToggleRow label="Battle invitations" description="Direct challenges and invitations from other learners." checked={formData.battleInvitations} onChange={value => handleChange('battleInvitations', value)} />
                    <ToggleRow label="Streak protection" description="A useful warning before your learning streak is at risk." checked={formData.streakWarnings} onChange={value => handleChange('streakWarnings', value)} />
                    <ToggleRow label="New learning resources" description="Relevant course content and newly available resources." checked={formData.resourceNotifications} onChange={value => handleChange('resourceNotifications', value)} />
                    <ToggleRow label="Service announcements" description="Maintenance windows, account notices, and important updates." checked={formData.systemAlerts} onChange={value => handleChange('systemAlerts', value)} />
                  </div>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Delivery</h3>
                    <ToggleRow label="Browser notifications" description="Show system notifications when your browser is open." checked={formData.browserNotifications} onChange={value => handleChange('browserNotifications', value)} />
                    <ToggleRow label="Email notifications" description="Send selected important alerts to your account email." checked={formData.emailNotifications} onChange={value => handleChange('emailNotifications', value)} />
                    <ToggleRow label="Notification sounds" description="Play a subtle sound for study and activity alerts." checked={formData.notificationSound} onChange={value => handleChange('notificationSound', value)} />
                    <ToggleRow label="Battle sound effects" description="Keep audio cues available during battle countdowns." checked={formData.soundEffects} onChange={value => handleChange('soundEffects', value)} />
                    <SettingField label="Notification timing">
                      <select value={formData.notificationDigest} onChange={e => handleChange('notificationDigest', e.target.value)} style={inputStyle}>
                        <option value="instant">Send as they happen</option>
                        <option value="daily">One daily summary</option>
                      </select>
                    </SettingField>
                  </div>
                  <div style={cardStyle}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                      <div>
                        <h3 style={{ ...cardHeaderStyle, marginBottom: 6 }}>Quiet hours</h3>
                        <p style={{ margin: 0, color: 'rgba(255,255,255,0.42)', fontSize: 12, lineHeight: 1.5 }}>
                          Delay non-essential alerts during a time you choose.
                        </p>
                      </div>
                      <input
                        type="checkbox"
                        checked={formData.quietHours}
                        onChange={e => handleChange('quietHours', e.target.checked)}
                        aria-label="Enable quiet hours"
                        style={{ width: 18, height: 18, accentColor: '#fff', cursor: 'pointer', marginTop: 2 }}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, marginTop: 16 }}>
                      <SettingField label="Start time">
                        <input type="time" value={formData.quietHoursStart} onChange={e => handleChange('quietHoursStart', e.target.value)} disabled={!formData.quietHours} style={{ ...inputStyle, opacity: formData.quietHours ? 1 : 0.55 }} />
                      </SettingField>
                      <SettingField label="End time">
                        <input type="time" value={formData.quietHoursEnd} onChange={e => handleChange('quietHoursEnd', e.target.value)} disabled={!formData.quietHours} style={{ ...inputStyle, opacity: formData.quietHours ? 1 : 0.55 }} />
                      </SettingField>
                    </div>
                  </div>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Notification History</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                      <p style={{ margin: 0, color: 'rgba(255,255,255,0.48)', fontSize: 12 }}>
                        {notifications.length === 0
                          ? 'No notification history.'
                          : `${notifications.length} notification${notifications.length === 1 ? '' : 's'} · ${unreadCount} unread`}
                      </p>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <button type="button" disabled={unreadCount === 0} onClick={() => { markAllRead(); setStatusMessage('All notifications marked as read.'); setTimeout(() => setStatusMessage(''), 3000); }} style={{ ...secondaryBtnStyle, opacity: unreadCount === 0 ? 0.45 : 1 }}>Mark all as read</button>
                        <button type="button" disabled={notifications.length === 0} onClick={() => { clearAll(); setStatusMessage('Notification history cleared.'); setTimeout(() => setStatusMessage(''), 3000); }} style={{ ...secondaryBtnStyle, opacity: notifications.length === 0 ? 0.45 : 1 }}>Clear history</button>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" style={{ ...primaryBtnStyle, background: ' #FFFBFD ', color: '#000' }}>Save Preferences</button>
                  </div>
                </form>
              )}
              </div>
            </div>
          )}

      </div>
      {socialLinksOpen && <SocialLinksModal draftSocialLinks={draftSocialLinks} setDraftSocialLinks={setDraftSocialLinks} onClose={() => setSocialLinksOpen(false)} onSave={saveSocialLinks} />}
      {scheduleOpen && <SchedulePicker value={draftSchedule} setValue={setDraftSchedule} onClose={() => setScheduleOpen(false)} onSave={saveSchedule} />}
      {courseToRemove && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="remove-course-title"
          aria-describedby="remove-course-description"
          onKeyDown={event => {
            if (event.key === 'Escape' && !isRemovingCourse) setCourseToRemove(null);
          }}
          onMouseDown={event => {
            if (event.target === event.currentTarget && !isRemovingCourse) setCourseToRemove(null);
          }}
          style={{ position: 'fixed', inset: 0, zIndex: 300, display: 'grid', placeItems: 'center', padding: 20, background: 'rgba(0,0,0,0.72)' }}
        >
          <div style={{ width: '100%', maxWidth: 440, padding: 28, borderRadius: 16, background: '#121215', border: '1px solid rgba(255,255,255,0.12)', boxShadow: '0 24px 80px rgba(0,0,0,0.55)' }}>
            <h2 id="remove-course-title" style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 600 }}>Remove course?</h2>
            <p id="remove-course-description" style={{ margin: '0 0 24px', color: 'rgba(255,255,255,0.65)', fontSize: 14, lineHeight: 1.6 }}>
              Are you sure you want to remove <strong style={{ color: '#fff' }}>{courseToRemove.name}</strong> and its units from your enrolled courses?
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 16 }}>
              <button
                ref={removeCourseCancelButtonRef}
                type="button"
                disabled={isRemovingCourse}
                onClick={() => setCourseToRemove(null)}
                style={{ padding: '9px 14px', border: '1px solid rgba(255,255,255,0.18)', borderRadius: 8, background: 'transparent', color: '#fff', fontSize: 13, cursor: isRemovingCourse ? 'not-allowed' : 'pointer' }}
              >
                Cancel
              </button>
              <ShredButton
                onClick={handleConfirmRemoveCourse}
                disabled={isRemovingCourse}
                shredding={isRemovingCourse}
                label={isRemovingCourse ? 'Shredding...' : 'Shred'}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ProfileCard({ formData, socialData, handleChange, handleImageUpload, openSocialLinks, setActiveTab, setStatusMessage }) {
  const bioCharacterCount = formData.bio.length;
  const profileName = formData.name?.trim() || 'Student';
  const profileInitials = profileName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0].toUpperCase())
    .join('');

  return (
    <section style={profileCardStyle}>
      <div style={{ position: 'relative', height: 132, margin: -22, marginBottom: 0, overflow: 'hidden', borderRadius: '22px 22px 0 0', background: 'linear-gradient(120deg, rgba(25,20,46,0.4), rgba(76,61,130,0.18)), url("/Darkfloral.jpg") center/cover' }}>
        <span style={{ position: 'absolute', right: 14, top: 14, padding: '7px 11px', borderRadius: 99, background: 'rgba(12,11,20,0.78)', color: '#ddd6fe', fontSize: 10, fontWeight: 700 }}>Focus Room 1</span>
      </div>
      <div style={{ position: 'relative', marginTop: -38, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div style={{ position: 'relative' }}>
          <div style={{ width: 86, height: 86, borderRadius: '50%', border: '5px solid #171717', overflow: 'hidden', background: '#262626', display: 'grid', placeItems: 'center', boxShadow: '0 8px 20px rgba(0,0,0,0.35)' }}>
            {formData.profilePicture ? <img src={formData.profilePicture} alt={profileName} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ fontSize: 27, color: '#4c1d95', fontWeight: 800 }}>{profileInitials || 'S'}</span>}
          </div>
          <span style={{ position: 'absolute', right: 3, bottom: 6, width: 15, height: 15, borderRadius: '50%', background: '#22c55e', border: '3px solid #171717' }} />
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', paddingBottom: 4 }}>
          <label style={{ ...secondaryBtnStyle, padding: '8px 12px', color: '#fff', borderColor: '#404040', cursor: 'pointer' }}>Upload<input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} /></label>
          <button type="button" onClick={openSocialLinks} style={{ ...secondaryBtnStyle, padding: '8px 12px', color: '#fff', borderColor: '#404040' }}>Add Socials</button>
        </div>
      </div>
      <div style={{ marginTop: 15 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}><h2 style={{ margin: 0, color: '#fff', fontSize: 27, letterSpacing: '-0.04em' }}>{profileName}</h2><span style={{ display: 'grid', placeItems: 'center', width: 18, height: 18, borderRadius: '50%', background: '#2563eb', color: '#fff' }}><Check size={12} strokeWidth={3} /></span><span style={{ padding: '4px 7px', borderRadius: 7, background: '#3f172f', color: '#f9a8d4', fontSize: 10, fontWeight: 800 }}>LVL {formData.level ?? 0}</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: 14, rowGap: 13, marginTop: 17, color: '#a3a3a3', fontSize: 12, lineHeight: 1.45 }}>
          <ProfileDetail icon={<Globe size={15} />} label="Country" value={formData.country || 'Not provided'} />
          <ProfileDetail icon={<GraduationCap size={16} />} label="Institution" value={formData.institution || 'Not provided'} />
          <ProfileDetail icon={<Mail size={15} />} label="Email" value={formData.email || 'Not provided'} />
          <ProfileDetail icon={<CalendarDays size={15} />} label="Age" value={formData.age ? `${formData.age}` : 'Not provided'} />
          <ProfileDetail icon={<BookOpen size={15} />} label="Course" value={formData.courseOfStudy || 'Not provided'} />
          <ProfileDetail icon={<GraduationCap size={16} />} label="Level" value={formData.academicLevel || 'Not provided'} />
        </div>
      </div>
      {formData.interests?.length > 0 && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 17 }}>{formData.interests.map(tag => <span key={tag} style={profileTagStyle}>{tag}</span>)}</div>}
      <textarea value={formData.bio} maxLength={100} onChange={e => handleChange('bio', e.target.value)} placeholder="You don't have a bio yet" aria-label="Profile bio" rows={3} style={{ width: '100%', marginTop: 17, padding: 14, boxSizing: 'border-box', borderRadius: 14, background: '#171717', border: '1px solid #262626', color: '#d4d4d4', font: 'inherit', fontSize: 12, lineHeight: 1.5, resize: 'vertical', outline: 'none' }} />
      <span style={{ display: 'block', marginTop: 6, color: bioCharacterCount >= 100 ? '#f9a8d4' : '#737373', fontSize: 11, textAlign: 'right' }}>{bioCharacterCount}/100</span>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 6, marginTop: 19, textAlign: 'center' }}>
        <ProfileCount value={socialData.followers.length} label="Followers" />
        <ProfileCount value={socialData.following.length} label="Following" />
        <ProfileCount value={socialData.favorites.length} label="Favorites" />
        <ProfileCount value={socialData.blocked.length} label="Blocked" />
      </div>
      <button type="button" onClick={() => setActiveTab('social')} style={{ width: '100%', marginTop: 18, border: '1px solid #303030', borderRadius: 14, padding: '14px', background: 'linear-gradient(135deg, #1a1a1a, #111)', color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Manage followers</button>
      <button type="button" aria-label="Profile menu" onClick={() => setStatusMessage('Profile menu options are available in the settings sections.')} style={{ display: 'grid', placeItems: 'center', width: 32, height: 32, margin: '14px 0 0 auto', border: '1px solid #404040', borderRadius: '50%', background: '#171717', color: '#a3a3a3', cursor: 'pointer' }}><MoreHorizontal size={16} /></button>
    </section>
  )
}

function ProfileDetail({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 7, minWidth: 0 }}>
      <span style={{ color: '#737373', flexShrink: 0, lineHeight: 0 }}>{icon}</span>
      <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>{label}: <span style={{ color: '#d4d4d4' }}>{value}</span></span>
    </div>
  )
}

function ProfileCount({ value, label }) {
  return (
    <div>
      <strong style={{ display: 'block', color: '#fff', fontSize: 22, lineHeight: 1.2 }}>{value}</strong>
      <span style={{ color: '#a3a3a3', fontSize: 10 }}>{label}</span>
    </div>
  )
}

function formatSchedule(schedule) {
  const [rawHour = '00', rawMinute = '00', rawSecond = '00'] = schedule.split(':');
  const hour24 = Number(rawHour) || 0;
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${String(Number(rawMinute) || 0).padStart(2, '0')}:${String(Number(rawSecond) || 0).padStart(2, '0')} ${hour24 >= 12 ? 'PM' : 'AM'}`;
}

function formatStudyDuration(seconds) {
  const totalSeconds = Math.max(0, Math.floor(Number(seconds) || 0));
  if (totalSeconds < 60) return `${totalSeconds}s`;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours ? `${hours}h ${minutes}m` : `${minutes}m`;
}

function getLocalStudyDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function SchedulePicker({ value, setValue, onClose, onSave }) {
  const audioContextRef = useRef(null);
  const hours = Array.from({ length: 12 }, (_, index) => index + 1);
  const minutes = Array.from({ length: 60 }, (_, index) => index);
  const periods = ['AM', 'PM'];

  const playTick = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioContextRef.current) audioContextRef.current = new AudioContextClass();
    const context = audioContextRef.current;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(1450, context.currentTime);
    gain.gain.setValueAtTime(0.045, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.035);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.04);
  };

  const changeValue = (field, nextValue) => {
    setValue(current => ({ ...current, [field]: nextValue }));
    playTick();
  };

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="schedule-picker-title" style={{ position: 'fixed', inset: 0, zIndex: 210, display: 'grid', placeItems: 'center', padding: 20, background: 'rgba(0,0,0,0.72)' }}>
      <div style={{ width: 'min(560px, 100%)', background: '#050505', color: '#fff', border: '1px solid #303030', borderRadius: 18, boxShadow: '0 24px 80px rgba(0,0,0,0.55)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 28px', borderBottom: '1px solid #1f1f1f' }}>
          <h2 id="schedule-picker-title" style={{ margin: 0, fontSize: 24, fontWeight: 500 }}>Study Reminder Schedule</h2>
          <button type="button" onClick={onClose} aria-label="Close schedule picker" style={{ width: 40, height: 40, border: 0, borderRadius: '50%', background: '#171717', color: '#fff', fontSize: 25, lineHeight: 1, cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, padding: '28px 20px' }}>
          <WheelColumn field="hour" options={hours} value={value.hour} onChange={changeValue} onTick={playTick} />
          <span style={{ color: '#777', fontSize: 22 }}>:</span>
          <WheelColumn field="minute" options={minutes} value={value.minute} onChange={changeValue} onTick={playTick} format={option => String(option).padStart(2, '0')} />
          <span style={{ color: '#777', fontSize: 22 }}>:</span>
          <WheelColumn field="second" options={minutes} value={value.second} onChange={changeValue} onTick={playTick} format={option => String(option).padStart(2, '0')} />
          <WheelColumn field="period" options={periods} value={value.period} onChange={changeValue} onTick={playTick} />
        </div>
        <p style={{ margin: '0 28px 24px', color: '#777', fontSize: 12, textAlign: 'center' }}>Scroll each column or select a value. Timer sound plays while choosing.</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 14, padding: '22px 28px', borderTop: '1px solid #1f1f1f' }}>
          <button type="button" onClick={onClose} style={{ ...secondaryBtnStyle, border: 0, color: '#d4d4d4' }}>Discard Changes</button>
          <button type="button" onClick={onSave} style={{ ...primaryBtnStyle, background: '#FFFBFD', color: '#000' }}>Save</button>
        </div>
      </div>
    </div>
  );
}

function WheelColumn({ field, options, value, onChange, onTick, format = option => option }) {
  const columnRef = useRef(null);
  const itemHeight = 34;
  const selectedIndex = options.indexOf(value);

  useEffect(() => {
    if (columnRef.current && selectedIndex >= 0) {
      columnRef.current.scrollTop = selectedIndex * itemHeight;
    }
  }, [selectedIndex]);

  const handleScroll = event => {
    const index = Math.max(0, Math.min(options.length - 1, Math.round(event.currentTarget.scrollTop / itemHeight)));
    if (options[index] !== value) {
      onChange(field, options[index]);
    }
  };

  return (
    <div ref={columnRef} onScroll={handleScroll} aria-label={`${field} picker`} role="listbox" style={{ width: 88, height: 170, overflowY: 'scroll', overflowX: 'hidden', scrollSnapType: 'y mandatory', scrollbarWidth: 'none', borderRadius: 12, background: '#0b0b0b', border: '1px solid #242424', cursor: 'ns-resize' }}>
      <div style={{ padding: '68px 0' }}>
        {options.map(option => (
          <button key={option} type="button" role="option" aria-selected={option === value} onClick={() => onChange(field, option)} style={{ display: 'block', width: '100%', height: 34, scrollSnapAlign: 'center', border: 0, background: option === value ? '#1f1f1f' : 'transparent', color: option === value ? '#fff' : '#555', fontSize: option === value ? 20 : 14, fontWeight: option === value ? 700 : 400, cursor: 'pointer' }}>
            {format(option)}
          </button>
        ))}
      </div>
    </div>
  );
}

function SocialLinksModal({ draftSocialLinks, setDraftSocialLinks, onClose, onSave }) {
  const providers = ['Instagram', 'LinkedIn', 'Facebook', 'TikTok', 'YouTube', 'Snapchat', 'WhatsApp', 'Telegram', 'Discord'];

  const updateLink = (index, field, value) => {
    setDraftSocialLinks(links => links.map((link, linkIndex) => linkIndex === index ? { ...link, [field]: value } : link));
  };

  const addRow = () => setDraftSocialLinks(links => [...links, { provider: '', handle: '' }]);
  const removeRow = (index) => setDraftSocialLinks(links => links.filter((_, linkIndex) => linkIndex !== index));

  return (
    <div role="dialog" aria-modal="true" aria-labelledby="social-links-title" style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'grid', placeItems: 'center', padding: 20, background: 'rgba(0,0,0,0.72)' }}>
      <div style={{ width: 'min(860px, 100%)', maxHeight: '90vh', overflowY: 'auto', background: '#050505', color: '#fff', border: '1px solid #303030', borderRadius: 18, boxShadow: '0 24px 80px rgba(0,0,0,0.55)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 32px', borderBottom: '1px solid #1f1f1f' }}>
          <h2 id="social-links-title" style={{ margin: 0, fontSize: 30, fontWeight: 500 }}>Social Links</h2>
          <button type="button" onClick={onClose} aria-label="Close social links" style={{ width: 44, height: 44, border: 0, borderRadius: '50%', background: '#171717', color: '#fff', fontSize: 28, lineHeight: 1, cursor: 'pointer' }}>×</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: '34px 32px' }}>
          {draftSocialLinks.map((link, index) => (
            <div key={`${index}-${link.provider}`} style={{ display: 'grid', gridTemplateColumns: 'minmax(180px, 0.8fr) minmax(220px, 1.6fr) 42px', gap: 14, alignItems: 'center' }}>
              <select value={link.provider} onChange={e => updateLink(index, 'provider', e.target.value)} aria-label={`Social provider ${index + 1}`} style={socialModalInputStyle}>
                <option value="" style={{ background: '#050505' }}>Provider</option>
                {providers.map(provider => <option key={provider} value={provider} style={{ background: '#050505' }}>{provider}</option>)}
              </select>
              <input value={link.handle} onChange={e => updateLink(index, 'handle', e.target.value)} placeholder="Handle" aria-label={`Social handle ${index + 1}`} style={socialModalInputStyle} />
              <button type="button" onClick={() => removeRow(index)} aria-label={`Remove social link ${index + 1}`} style={{ width: 38, height: 38, border: '1px solid #404040', borderRadius: '50%', background: '#171717', color: '#fff', fontSize: 22, cursor: 'pointer' }}>−</button>
            </div>
          ))}
          <button type="button" onClick={addRow} aria-label="Add another social link" style={{ alignSelf: 'flex-start', width: 42, height: 42, border: 0, borderRadius: '50%', background: '#8b9cff', color: '#fff', fontSize: 28, lineHeight: 1, cursor: 'pointer' }}>+</button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 30, padding: '28px 32px', borderTop: '1px solid #1f1f1f' }}>
          <button type="button" onClick={onClose} style={{ ...secondaryBtnStyle, border: 0, color: '#d4d4d4', fontSize: 16 }}>Discard Changes</button>
          <button type="button" onClick={onSave} style={{ border: 0, borderRadius: 12, padding: '16px 48px', background: '#3b82f6', color: '#fff', fontSize: 18, fontWeight: 700, cursor: 'pointer' }}>Save</button>
        </div>
      </div>
    </div>
  );
}

function ProfileStat({ icon, label, value }) {
  return <div style={{ ...dashboardCardStyle, padding: 16 }}><div style={{ display: 'flex', alignItems: 'center', gap: 7, color: '#a78bfa' }}>{icon}<span style={{ color: '#85818e', fontSize: 10, fontWeight: 800, letterSpacing: '0.08em' }}>{label}</span></div><strong style={{ display: 'block', marginTop: 13, color: '#f7f6fb', fontSize: 18 }}>{value}</strong></div>
}

function formatJoinDate(value) {
  if (!value) return 'Unavailable';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unavailable';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

function SectionEyebrow({ children, color = '#a78bfa' }) {
  return <span style={{ color, fontSize: 10, fontWeight: 800, letterSpacing: '0.14em' }}>{children}</span>
}

function SessionRow({ session }) {
  const durationSeconds = Number(session.duration_seconds) || 0;
  const duration = durationSeconds < 60
    ? `${durationSeconds}s`
    : `${Math.floor(durationSeconds / 60)}m`;
  const description = session.event_type === 'call'
    ? `${session.call_type === 'audio' ? 'Audio' : 'Video'} call · ${session.room_name}`
    : session.room_name;

  return (
    <div style={{ padding: '14px 0', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <div style={{ marginBottom: 8, color: '#a3a3a3', fontSize: 12, fontWeight: 600 }}>{description}</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 14, alignItems: 'center' }}>
        <div>
          <span style={{ display: 'block', color: '#85818e', fontSize: 10, textTransform: 'uppercase' }}>From</span>
          <strong style={{ color: '#f7f6fb', fontSize: 13 }}>{formatSessionTime(session.started_at)}</strong>
        </div>
        <div>
          <span style={{ display: 'block', color: '#85818e', fontSize: 10, textTransform: 'uppercase' }}>To</span>
          <strong style={{ color: session.ended_at ? '#f7f6fb' : '#4ade80', fontSize: 13 }}>
            {session.ended_at ? formatSessionTime(session.ended_at) : 'Now'}
          </strong>
        </div>
        <span style={{ color: '#a78bfa', fontSize: 12, fontWeight: 700 }}>{duration}</span>
      </div>
    </div>
  );
}

function formatSessionDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unknown date';
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

function getSessionDateSearchValues(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return [];
  return [
    formatSessionDate(date),
    new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date),
    date.toLocaleDateString(),
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
  ];
}

function normalizeSessionSearch(value) {
  return String(value || '')
    .trim()
    .toLocaleLowerCase()
    .replace(/[,.]/g, '')
    .replace(/\s+/g, ' ');
}

function formatSessionTime(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function SettingField({ label, description, children }) {
  return (
    <div style={{ marginTop: 14 }}>
      <label style={{ ...labelStyle, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {label}
        {children}
      </label>
      {description && <span style={helpTextStyle}>{description}</span>}
    </div>
  )
}

function SocialListSection({ title, count, description, emptyMessage, children }) {
  const [expanded, setExpanded] = useState(count > 0);

  return (
    <section style={{ border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, background: '#151519', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '14px 16px' }}>
        <div style={{ minWidth: 0 }}>
          <span style={{ display: 'block', color: '#f4f4f5', fontSize: 13, fontWeight: 600 }}>{title}</span>
          <span style={{ display: 'block', marginTop: 4, color: 'rgba(255,255,255,0.45)', fontSize: 11, lineHeight: 1.4 }}>
            {count > 0 ? description : emptyMessage}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <span style={{ display: 'grid', minWidth: 34, height: 34, placeItems: 'center', padding: '0 8px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, color: count > 0 ? '#e9d5ff' : 'rgba(255,255,255,0.75)', background: count > 0 ? 'rgba(167,139,250,0.12)' : 'rgba(255,255,255,0.03)', fontSize: 18, fontWeight: 800 }}>
            {count}
          </span>
          <button
            type="button"
            disabled={count === 0}
            onClick={() => setExpanded(current => !current)}
            style={{ ...secondaryBtnStyle, padding: '7px 9px', fontSize: 11, opacity: count === 0 ? 0.45 : 1, cursor: count === 0 ? 'not-allowed' : 'pointer' }}
          >
            {expanded ? 'Less' : 'More'}
          </button>
        </div>
      </div>
      {count > 0 && expanded && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '0 12px 12px' }}>
          {children}
        </div>
      )}
    </section>
  );
}

function SocialListRow({ user, muted = false, children }) {
  const initial = user.name?.trim().charAt(0).toUpperCase() || 'L';
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, padding: '10px 12px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 10, background: 'rgba(255,255,255,0.025)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        <span aria-hidden="true" style={{ display: 'grid', width: 30, height: 30, flexShrink: 0, placeItems: 'center', borderRadius: '50%', color: muted ? '#a1a1aa' : '#ddd6fe', background: muted ? 'rgba(161,161,170,0.12)' : 'rgba(167,139,250,0.12)', fontSize: 12, fontWeight: 600 }}>
          {initial}
        </span>
        <span style={{ overflow: 'hidden', color: muted ? 'rgba(255,255,255,0.55)' : '#f4f4f5', fontSize: 13, fontWeight: 500, textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {user.name}
        </span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginLeft: 'auto' }}>
        {children}
      </div>
    </div>
  );
}

function ToggleRow({ label, description, checked, onChange }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <div>
        <span style={{ fontSize: 14, fontWeight: 500, display: 'block' }}>{label}</span>
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{description}</span>
      </div>
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} style={{ width: 18, height: 18, accentColor: '#fff', cursor: 'pointer', flexShrink: 0 }} />
    </div>
  )
}

const cardStyle = {
  background: '#121215',
  border: '1px solid rgba(255,255,255,0.06)',
  borderRadius: '16px',
  padding: '32px',
  boxSizing: 'border-box'
};

const cardHeaderStyle = {
  fontSize: '11px',
  fontWeight: 700,
  color: 'rgba(255,255,255,0.4)',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  margin: '0 0 24px 0'
};

const labelStyle = {
  fontSize: '12px',
  color: 'rgba(255,255,255,0.6)',
  fontWeight: 500
};

const inputStyle = {
  background: '#19191d',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '8px',
  padding: '12px 16px',
  color: '#fff',
  fontSize: '14px',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box'
};

const helpTextStyle = {
  color: 'rgba(255,255,255,0.42)',
  fontSize: 11,
  lineHeight: 1.5,
};

const primaryBtnStyle = {
  background: '#fff',
  color: '#000',
  border: 'none',
  borderRadius: '8px',
  padding: '12px 24px',
  fontSize: '14px',
  fontWeight: 600,
  cursor: 'pointer'
};

const secondaryBtnStyle = {
  background: 'transparent',
  color: 'rgba(255,255,255,0.7)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: '8px',
  padding: '10px 16px',
  fontSize: '13px',
  cursor: 'pointer'
};

const dashboardCardStyle = {
  background: '#111116',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: 20,
  padding: 20,
  boxSizing: 'border-box',
  boxShadow: '0 16px 40px rgba(0,0,0,0.16)',
};

const profileCardStyle = {
  position: 'sticky',
  top: 24,
  background: '#000',
  color: '#fff',
  borderRadius: 22,
  padding: 22,
  boxSizing: 'border-box',
  boxShadow: '0 20px 50px rgba(0,0,0,0.24)',
};

const socialModalInputStyle = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '15px 18px',
  border: '1px solid #4a4a4a',
  borderRadius: 14,
  background: '#0d0d0d',
  color: '#fff',
  fontSize: 16,
  outline: 'none',
};

const profileTagStyle = {
  padding: '7px 9px',
  borderRadius: 99,
  background: '#171717',
  color: '#d4d4d4',
  fontSize: 10,
  lineHeight: 1.1,
};

const segmentActiveStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 6,
  border: 0,
  borderRadius: 8,
  padding: '8px 10px',
  background: '#312e3b',
  color: '#fff',
  fontSize: 10,
  fontWeight: 700,
  cursor: 'pointer',
};

const segmentStyle = {
  ...segmentActiveStyle,
  background: 'transparent',
  color: '#85818e',
  fontWeight: 500,
};