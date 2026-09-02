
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

import { useState, useEffect } from 'react';
import Sidebar from '@/components/common/Sidebar';
import Topbar from '@/components/common/Topbar';

export default function StudentSettings() {
  const [activeTab, setActiveTab] = useState('general');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    bio: '',
    profilePicture: '',
    notifications: true,
    soundEffects: true,
    aiAssistanceLevel: 'balanced',
    autoSaveNotes: true,
  });
  
  // New State for Courses, Units, and Social/Metrics Data
  const [courses, setCourses] = useState([]);
  const [newCourseName, setNewCourseName] = useState('');
  const [newUnitName, setNewUnitName] = useState('');
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  const [socialData, setSocialData] = useState({
    followers: [],
    following: [],
    blocked: [],
    favorites: [],
  });

  const [metrics, setMetrics] = useState({
    hoursSpent: 0,
    achievements: [],
    focusPartners: [],
  });

  const [passwordData, setPasswordData] = useState({ current: '', next: '', confirm: '' });
  const [activeSessions, setActiveSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusMessage, setStatusMessage] = useState('');

  // Fetch live user settings, courses, social graphs, and metrics on mount
  useEffect(() => {
    async function fetchUserSettings() {
      try {
        const res = await fetch('/api/student/settings');
        if (!res.ok) throw new Error('Failed to fetch user settings.');
        const data = await res.json();
        
        setFormData({
          name: data.name || '',
          email: data.email || '',
          institution: data.institution || '',
          bio: data.bio || '',
          profilePicture: data.profilePicture || '',
          notifications: data.notifications ?? true,
          soundEffects: data.soundEffects ?? true,
          aiAssistanceLevel: data.aiAssistanceLevel || 'balanced',
          autoSaveNotes: data.autoSaveNotes ?? true,
        });

        setActiveSessions(data.sessions || []);
        setCourses(data.courses || []);
        setSocialData({
          followers: data.followers || [],
          following: data.following || [],
          blocked: data.blocked || [],
          favorites: data.favorites || [],
        });
        setMetrics({
          hoursSpent: data.hoursSpent || 0,
          achievements: data.achievements || [],
          focusPartners: data.focusPartners || [],
        });
      } catch (err) {
        setStatusMessage('Error: Could not load profile configurations.');
      } finally {
        setLoading(false);
      }
    }
    fetchUserSettings();
  }, []);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setStatusMessage('');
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
  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!newCourseName.trim()) return;
    const newCourse = { id: Date.now().toString(), name: newCourseName, units: [] };
    setCourses([...courses, newCourse]);
    setNewCourseName('');
  };

  const handleAddUnit = (courseId, e) => {
    e.preventDefault();
    if (!newUnitName.trim()) return;
    setCourses(courses.map(course => {
      if (course.id === courseId) {
        return { ...course, units: [...course.units, { id: Date.now().toString(), name: newUnitName }] };
      }
      return course;
    }));
    setNewUnitName('');
  };

  const handleRemoveCourse = (courseId) => {
    setCourses(courses.filter(c => c.id !== courseId));
  };

  const handleRemoveUnit = (courseId, unitId) => {
    setCourses(courses.map(course => {
      if (course.id === courseId) {
        return { ...course, units: course.units.filter(u => u.id !== unitId) };
      }
      return course;
    }));
  };

  // Social Relationship Management Handlers
  const handleSocialAction = async (actionType, targetUserId) => {
    try {
      const res = await fetch('/api/student/social', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actionType, targetUserId }),
      });
      if (!res.ok) throw new Error('Action failed.');
      const updatedSocial = await res.json();
      setSocialData(updatedSocial);
    } catch (err) {
      setStatusMessage('Error updating social list.');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setStatusMessage('Saving updates...');
    try {
      const payload = { ...formData, courses, socialData };
      const res = await fetch('/api/student/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to update settings.');
      setStatusMessage('Changes updated successfully.');
    } catch (err) {
      setStatusMessage('Error: Failed to save changes.');
    }
    setTimeout(() => setStatusMessage(''), 4000);
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwordData.next !== passwordData.confirm) {
      setStatusMessage('Error: New passwords do not match.');
      return;
    }
    setStatusMessage('Updating password...');
    try {
      const res = await fetch('/api/student/auth/password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: passwordData.current, newPassword: passwordData.next }),
      });
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Failed to update password.');
      }
      setStatusMessage('Password updated successfully.');
      setPasswordData({ current: '', next: '', confirm: '' });
    } catch (err) {
      setStatusMessage(`Error: ${err.message}`);
    }
    setTimeout(() => setStatusMessage(''), 4000);
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#09090b', color: '#fff', fontFamily: "'Inter', sans-serif" }}>
      <Sidebar />
      
      <div style={{ marginLeft: '240px', flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, boxSizing: 'border-box' }}>
        <Topbar sidebarWidth={240} />
        
        <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto', padding: '40px 24px', boxSizing: 'border-box' }}>
          
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '10px', background: 'rgba(255,255,255,0.04)', padding: '4px 10px', borderRadius: '20px', letterSpacing: '0.06em', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
              ENTERPRISE USER CONFIGURATION
            </span>
            <h1 style={{ margin: '8px 0 0', fontSize: '32px', fontWeight: 400, fontFamily: "'Cormorant Garamond', serif" }}>
              Control <span style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)' }}>Center</span>
            </h1>
          </div>

          {/* Navigation Tabs */}
          <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid rgba(255,255,255,0.06)', marginBottom: '32px', paddingBottom: '12px', flexWrap: 'wrap' }}>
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
                  padding: '8px 16px',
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

          {statusMessage && (
            <div style={{ background: statusMessage.includes('Error') ? 'rgba(248, 113, 113, 0.1)' : 'rgba(46, 204, 113, 0.1)', border: '1px solid', borderColor: statusMessage.includes('Error') ? 'rgba(248, 113, 113, 0.2)' : 'rgba(46, 204, 113, 0.2)', borderRadius: '8px', padding: '14px 20px', color: statusMessage.includes('Error') ? '#f87171' : '#2ecc71', fontSize: '13px', marginBottom: '24px' }}>
              {statusMessage}
            </div>
          )}

          {loading ? (
            <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', padding: '40px 0', textAlign: 'center' }}>Loading user configuration...</div>
          ) : (
            <>
              {/* TAB 1: GENERAL & PROFILE */}
              {activeTab === 'general' && (
                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Profile Picture & Bio</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '20px' }}>
                      <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#19191d', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {formData.profilePicture ? (
                          <img src={formData.profilePicture} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <span style={{ fontSize: '24px', color: 'rgba(255,255,255,0.3)' }}>{formData.name ? formData.name[0] : 'U'}</span>
                        )}
                      </div>
                      <div>
                        <label style={{ ...primaryBtnStyle, display: 'inline-block', cursor: 'pointer', padding: '8px 16px', fontSize: '12px' }}>
                          Upload New Picture
                          <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                        </label>
                        <span style={{ display: 'block', fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '6px' }}>JPG, PNG or GIF up to 5MB.</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={labelStyle}>Biography / About Me</label>
                      <textarea rows={3} value={formData.bio} onChange={e => handleChange('bio', e.target.value)} placeholder="Write a short professional bio..." style={{ ...inputStyle, fontFamily: 'inherit', resize: 'vertical' }} />
                    </div>
                  </div>

                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Student Credentials</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={labelStyle}>Full Name</label>
                        <input type="text" value={formData.name} onChange={e => handleChange('name', e.target.value)} style={inputStyle} required />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={labelStyle}>Academic Email</label>
                        <input type="email" value={formData.email} onChange={e => handleChange('email', e.target.value)} style={inputStyle} required />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', gridColumn: 'span 2' }}>
                        <label style={labelStyle}>Enrolled Institution</label>
                        <input type="text" value={formData.institution} onChange={e => handleChange('institution', e.target.value)} style={inputStyle} />
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" style={primaryBtnStyle}>Save Changes</button>
                  </div>
                </form>
              )}

              {/* TAB 2: COURSES & UNITS */}
              {activeTab === 'academics' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Manage Enrolled Courses & Units</h3>
                    
                    {/* Add Course Form */}
                    <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
                      <input 
                        type="text" 
                        placeholder="New Course Name (e.g., Computer Science)..." 
                        value={newCourseName} 
                        onChange={e => setNewCourseName(e.target.value)} 
                        style={inputStyle} 
                      />
                      <button onClick={handleAddCourse} style={primaryBtnStyle}>Add Course</button>
                    </div>

                    {courses.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>No courses added yet.</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {courses.map(course => (
                          <div key={course.id} style={{ background: '#19191d', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                              <h4 style={{ margin: 0, fontSize: '15px', fontWeight: 600 }}>{course.name}</h4>
                              <button onClick={() => handleRemoveCourse(course.id)} style={{ background: 'transparent', border: 'none', color: '#f87171', fontSize: '12px', cursor: 'pointer' }}>Remove Course</button>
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
                                    <button onClick={() => handleRemoveUnit(course.id, unit.id)} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '11px', cursor: 'pointer' }}>Delete</button>
                                  </div>
                                ))
                              )}
                            </div>

                            {/* Add Unit Inline */}
                            <div style={{ display: 'flex', gap: '8px' }}>
                              <input 
                                type="text" 
                                placeholder="Add unit/module name..." 
                                value={selectedCourseId === course.id ? newUnitName : ''} 
                                onFocus={() => setSelectedCourseId(course.id)}
                                onChange={e => setNewUnitName(e.target.value)} 
                                style={{ ...inputStyle, padding: '8px 12px', fontSize: '12px' }} 
                              />
                              <button onClick={(e) => handleAddUnit(course.id, e)} style={{ ...primaryBtnStyle, padding: '8px 16px', fontSize: '12px' }}>Add Unit</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button onClick={handleSave} style={primaryBtnStyle}>Save Academic Structure</button>
                  </div>
                </div>
              )}

              {/* TAB 3: SOCIAL & NETWORK */}
              {activeTab === 'social' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Followers ({socialData.followers.length})</h3>
                    {socialData.followers.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>No followers yet.</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {socialData.followers.map(user => (
                          <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#19191d', padding: '12px 16px', borderRadius: '8px' }}>
                            <span style={{ fontSize: '13px', fontWeight: 500 }}>{user.name}</span>
                            <button onClick={() => handleSocialAction('remove_follower', user.id)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', cursor: 'pointer' }}>Remove</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Following ({socialData.following.length})</h3>
                    {socialData.following.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>You are not following anyone yet.</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {socialData.following.map(user => (
                          <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#19191d', padding: '12px 16px', borderRadius: '8px' }}>
                            <span style={{ fontSize: '13px', fontWeight: 500 }}>{user.name}</span>
                            <button onClick={() => handleSocialAction('unfollow', user.id)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', cursor: 'pointer' }}>Unfollow</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Favorite Users ({socialData.favorites.length})</h3>
                    {socialData.favorites.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>No favorite users added.</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {socialData.favorites.map(user => (
                          <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#19191d', padding: '12px 16px', borderRadius: '8px' }}>
                            <span style={{ fontSize: '13px', fontWeight: 500 }}>★ {user.name}</span>
                            <button onClick={() => handleSocialAction('remove_favorite', user.id)} style={{ background: 'transparent', border: 'none', color: '#f87171', fontSize: '11px', cursor: 'pointer' }}>Remove Favorite</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Blocked Users ({socialData.blocked.length})</h3>
                    {socialData.blocked.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>No blocked users.</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {socialData.blocked.map(user => (
                          <div key={user.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#19191d', padding: '12px 16px', borderRadius: '8px' }}>
                            <span style={{ fontSize: '13px', fontWeight: 500, color: 'rgba(255,255,255,0.5)' }}>{user.name}</span>
                            <button onClick={() => handleSocialAction('unblock', user.id)} style={{ background: 'rgba(46,204,113,0.1)', border: 'none', color: '#2ecc71', padding: '4px 10px', borderRadius: '6px', fontSize: '11px', cursor: 'pointer' }}>Unblock</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: ACTIVITY & METRICS */}
              {activeTab === 'metrics' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Website Engagement Summary</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div style={{ background: '#19191d', padding: '20px', borderRadius: '12px' }}>
                        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Total Active Hours</span>
                        <span style={{ fontSize: '28px', fontWeight: 600 }}>{metrics.hoursSpent} hrs</span>
                      </div>
                      <div style={{ background: '#19191d', padding: '20px', borderRadius: '12px' }}>
                        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Total Achievements</span>
                        <span style={{ fontSize: '28px', fontWeight: 600 }}>{metrics.achievements.length}</span>
                      </div>
                    </div>
                  </div>

                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Unlocked Achievements</h3>
                    {metrics.achievements.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>No achievements recorded yet. Keep studying!</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {metrics.achievements.map((ach, idx) => (
                          <div key={idx} style={{ background: '#19191d', padding: '14px 16px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '13px', fontWeight: 500 }}>🏆 {ach.title}</span>
                            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{ach.date}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Focus Partners</h3>
                    {metrics.focusPartners.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>No active focus partners connected.</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {metrics.focusPartners.map((partner, idx) => (
                          <div key={idx} style={{ background: '#19191d', padding: '14px 16px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span style={{ fontSize: '13px', fontWeight: 500 }}>👥 {partner.name}</span>
                            <span style={{ fontSize: '11px', color: '#2ecc71', background: 'rgba(46,204,113,0.1)', padding: '4px 8px', borderRadius: '4px' }}>{partner.status || 'Active'}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 5: SECURITY */}
              {activeTab === 'security' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <form onSubmit={handlePasswordChange} style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Update Password</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={labelStyle}>Current Password</label>
                        <input type="password" value={passwordData.current} onChange={e => setPasswordData({...passwordData, current: e.target.value})} style={inputStyle} required />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={labelStyle}>New Password</label>
                        <input type="password" value={passwordData.next} onChange={e => setPasswordData({...passwordData, next: e.target.value})} style={inputStyle} required />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={labelStyle}>Confirm New Password</label>
                        <input type="password" value={passwordData.confirm} onChange={e => setPasswordData({...passwordData, confirm: e.target.value})} style={inputStyle} required />
                      </div>
                    </div>
                    <div style={{ marginTop: '24px' }}>
                      <button type="submit" style={primaryBtnStyle}>Update Password</button>
                    </div>
                  </form>

                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Active Sessions</h3>
                    {activeSessions.length === 0 ? (
                      <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)' }}>No active sessions recorded.</span>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {activeSessions.map((session, idx) => (
                          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#19191d', padding: '16px', borderRadius: '10px' }}>
                            <div>
                              <span style={{ fontSize: '13px', fontWeight: 500, display: 'block' }}>{session.device || 'Unknown Device'}</span>
                              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>IP: {session.ip || 'N/A'} • {session.location || 'Unknown Location'}</span>
                            </div>
                            <span style={{ fontSize: '11px', color: session.isCurrent ? '#2ecc71' : 'rgba(255,255,255,0.5)', background: session.isCurrent ? 'rgba(46,204,113,0.1)' : 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px' }}>
                              {session.isCurrent ? 'Active' : 'Connected'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 6: AI CONFIGURATION */}
              {activeTab === 'ai' && (
                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Neural Twin Parameters</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={labelStyle}>AI Guidance Depth</label>
                        <select value={formData.aiAssistanceLevel} onChange={e => handleChange('aiAssistanceLevel', e.target.value)} style={inputStyle}>
                          <option value="low">Subtle Hints & Prompts</option>
                          <option value="balanced">Adaptive Balanced Breakdown</option>
                          <option value="high">Deep Cognitive Re-engineering (Intensive)</option>
                        </select>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
                        <div>
                          <span style={{ fontSize: '14px', fontWeight: 500, display: 'block' }}>Auto-synced Revision Notes</span>
                          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Allow AI Twin to summarize library documents automatically.</span>
                        </div>
                        <input type="checkbox" checked={formData.autoSaveNotes} onChange={e => handleChange('autoSaveNotes', e.target.checked)} style={{ width: '18px', height: '18px', accentColor: '#fff', cursor: 'pointer' }} />
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" style={primaryBtnStyle}>Save AI Settings</button>
                  </div>
                </form>
              )}

              {/* TAB 7: NOTIFICATIONS */}
              {activeTab === 'notifications' && (
                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={cardStyle}>
                    <h3 style={cardHeaderStyle}>Alert Preferences</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <div>
                        <span style={{ fontSize: '14px', fontWeight: 500, display: 'block' }}>Live Match / Battle Push Alerts</span>
                        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Get notified instantly when arena challenges begin.</span>
                      </div>
                      <input type="checkbox" checked={formData.notifications} onChange={e => handleChange('notifications', e.target.checked)} style={{ width: '18px', height: '18px', accentColor: '#fff', cursor: 'pointer' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0' }}>
                      <div>
                        <span style={{ fontSize: '14px', fontWeight: 500, display: 'block' }}>Battle Sound Effects</span>
                        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Play audio indicators during countdown ticks.</span>
                      </div>
                      <input type="checkbox" checked={formData.soundEffects} onChange={e => handleChange('soundEffects', e.target.checked)} style={{ width: '18px', height: '18px', accentColor: '#fff', cursor: 'pointer' }} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button type="submit" style={primaryBtnStyle}>Save Preferences</button>
                  </div>
                </form>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  );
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