// 'new client';
// 'use client';

// import { useState } from 'react';
// import Sidebar from '@/components/common/Sidebar';
// import Topbar from '@/components/common/Topbar';

// export default function AdvancedStudentSupport() {
//   const [ticket, setTicket] = useState({ subject: '', category: 'technical', priority: 'medium', message: '' });
//   const [ticketsList, setTicketsList] = useState([
//     { id: 'TK-8492', subject: 'Study Battle rank sync error', status: 'Resolved', date: 'Aug 21, 2026' },
//     { id: 'TK-9012', subject: 'Smart Library document PDF parse issue', status: 'Under Review', date: 'Aug 22, 2026' }
//   ]);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [submittedMessage, setSubmittedMessage] = useState(false);

//   const handleTicketSubmit = (e) => {
//     e.preventDefault();
//     if (!ticket.subject || !ticket.message) return;

//     const newEntry = {
//       id: `TK-${Math.floor(1000 + Math.random() * 9000)}`,
//       subject: ticket.subject,
//       status: 'Open',
//       date: 'Today'
//     };

//     setTicketsList([newEntry, ...ticketsList]);
//     setTicket({ subject: '', category: 'technical', priority: 'medium', message: '' });
//     setSubmittedMessage(true);
//     setTimeout(() => setSubmittedMessage(false), 4000);
//   };

//   const faqs = [
//     { q: 'How are Study Battle scores calculated?', a: 'Points scale dynamically based on response speed, accuracy, and active win streaks.' },
//     { q: 'Can I restore an offline session?', a: 'Yes, your progress autosaves locally every 10 seconds and syncs via sockets upon reconnection.' },
//     { q: 'How do I upgrade my AI Twin diagnostic level?', a: 'Navigate to Control Center -> AI Twin Parameters to toggle cognitive assistance depth.' }
//   ];

//   const filteredFaqs = faqs.filter(item => 
//     item.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
//     item.a.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div style={{ display: 'flex', minHeight: '100vh', background: '#09090b', color: '#fff', fontFamily: "'Inter', sans-serif" }}>
//       <Sidebar />
      
//       <div style={{ marginLeft: '240px', flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
//         <Topbar sidebarWidth={240} />
        
//         <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
          
//           {/* Header & System Status Banner */}
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
//             <div>
//               <span style={{ fontSize: '10px', background: 'rgba(255,255,255,0.04)', padding: '4px 10px', borderRadius: '20px', letterSpacing: '0.06em', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
//                 HELP & INTEL CENTER
//               </span>
//               <h1 style={{ margin: '8px 0 0', fontSize: '32px', fontWeight: 400, fontFamily: "'Cormorant Garamond', serif" }}>
//                 Student Support & <span style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)' }}>Diagnostics</span>
//               </h1>
//             </div>

//             <div style={{ background: '#121215', border: '1px solid rgba(255,255,255,0.06)', padding: '10px 16px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
//               <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2ecc71', display: 'inline-block', boxShadow: '0 0 8px rgba(46,204,113,0.5)' }}></span>
//               <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>All Core Services Operational</span>
//             </div>
//           </div>

//           <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '24px', alignItems: 'start' }}>
            
//             {/* LEFT COLUMN: Submit Ticket & Ticket History */}
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
//               <div style={{ background: '#121215', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '32px' }}>
//                 <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 24px 0' }}>
//                   Submit Support Ticket
//                 </h3>

//                 {submittedMessage && (
//                   <div style={{ background: 'rgba(46, 204, 113, 0.1)', border: '1px solid rgba(46, 204, 113, 0.2)', borderRadius: '8px', padding: '14px 18px', color: '#2ecc71', fontSize: '13px', marginBottom: '20px' }}>
//                     ✓ Ticket successfully logged and routed to support queue.
//                   </div>
//                 )}

//                 <form onSubmit={handleTicketSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
//                   <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
//                     <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                       <label style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Category</label>
//                       <select value={ticket.category} onChange={e => setTicket({...ticket, category: e.target.value})} style={inputStyle}>
//                         <option value="technical">Technical Platform Error</option>
//                         <option value="battle">Study Battle Dispute</option>
//                         <option value="billing">Account & Access</option>
//                         <option value="library">Smart Library Parsing</option>
//                       </select>
//                     </div>
//                     <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                       <label style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Priority Level</label>
//                       <select value={ticket.priority} onChange={e => setTicket({...ticket, priority: e.target.value})} style={inputStyle}>
//                         <option value="low">Low Impact</option>
//                         <option value="medium">Standard Priority</option>
//                         <option value="urgent">Urgent / Blocking Exam</option>
//                       </select>
//                     </div>
//                   </div>

//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                     <label style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Subject Summary</label>
//                     <input type="text" placeholder="Brief statement of the issue..." value={ticket.subject} onChange={e => setTicket({...ticket, subject: e.target.value})} style={inputStyle} required />
//                   </div>

//                   <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
//                     <label style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', fontWeight: 500 }}>Detailed Description</label>
//                     <textarea rows={4} placeholder="Include context, steps to reproduce, or error codes..." value={ticket.message} onChange={e => setTicket({...ticket, message: e.target.value})} style={{ ...inputStyle, fontFamily: 'inherit', resize: 'vertical' }} required />
//                   </div>

//                   <button type="submit" style={primaryBtnStyle}>Dispatch Ticket</button>
//                 </form>
//               </div>

//               {/* Ticket History Ledger */}
//               <div style={{ background: '#121215', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '32px' }}>
//                 <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 20px 0' }}>
//                   Recent Ticket History
//                 </h3>
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//                   {ticketsList.map(t => (
//                     <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#19191d', padding: '14px 18px', borderRadius: '10px' }}>
//                       <div>
//                         <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '4px' }}>
//                           <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.5)' }}>{t.id}</span>
//                           <span style={{ fontSize: '13px', fontWeight: 500 }}>{t.subject}</span>
//                         </div>
//                         <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>Logged on {t.date}</span>
//                       </div>
//                       <span style={{ 
//                         fontSize: '11px', 
//                         padding: '4px 10px', 
//                         borderRadius: '6px', 
//                         background: t.status === 'Resolved' ? 'rgba(46,204,113,0.1)' : 'rgba(243,156,18,0.1)',
//                         color: t.status === 'Resolved' ? '#2ecc71' : '#f39c12'
//                       }}>
//                         {t.status}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//             </div>

//             {/* RIGHT COLUMN: Knowledge Base Search & FAQs */}
//             <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
//               <div style={{ background: '#121215', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '32px' }}>
//                 <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 16px 0' }}>
//                   Knowledge Base Search
//                 </h3>
//                 <input 
//                   type="text" 
//                   placeholder="Search articles & guides..." 
//                   value={searchQuery}
//                   onChange={e => setSearchQuery(e.target.value)}
//                   style={{ ...inputStyle, marginBottom: '20px' }}
//                 />

//                 <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
//                   {filteredFaqs.length > 0 ? (
//                     filteredFaqs.map((faq, index) => (
//                       <div key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '14px' }}>
//                         <h4 style={{ fontSize: '13px', fontWeight: 500, color: '#fff', margin: '0 0 4px 0' }}>{faq.q}</h4>
//                         <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.4 }}>{faq.a}</p>
//                       </div>
//                     ))
//                   ) : (
//                     <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>No matching documentation found.</span>
//                   )}
//                 </div>
//               </div>

//               <div style={{ background: '#121215', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '32px' }}>
//                 <h3 style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: '0 0 12px 0' }}>
//                   Priority Escalations
//                 </h3>
//                 <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', margin: '0 0 12px 0', lineHeight: 1.4 }}>For urgent institutional accounts or security emergencies:</p>
//                 <span style={{ fontFamily: 'monospace', fontSize: '13px', color: '#fff', background: 'rgba(255,255,255,0.04)', padding: '6px 10px', borderRadius: '6px', display: 'inline-block' }}>
//                   support@mindbridge.edu
//                 </span>
//               </div>

//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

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

import { useState } from 'react';
import Sidebar from '@/components/common/Sidebar';
import Topbar from '@/components/common/Topbar';

export default function StudentSupport() {
  const [ticket, setTicket] = useState({ subject: '', category: 'technical', priority: 'medium', message: '' });
  const [ticketsList, setTicketsList] = useState([
    { id: 'TK-8492', subject: 'Study Battle rank sync error', status: 'Resolved', date: 'Aug 21, 2026' },
    { id: 'TK-9012', subject: 'Smart Library document PDF parse issue', status: 'Under Review', date: 'Aug 22, 2026' }
  ]);
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticket.subject || !ticket.message) return;

    const newEntry = {
      id: `TK-${Math.floor(1000 + Math.random() * 9000)}`,
      subject: ticket.subject,
      status: 'Open',
      date: 'Today'
    };

    setTicketsList([newEntry, ...ticketsList]);
    setTicket({ subject: '', category: 'technical', priority: 'medium', message: '' });
    setSubmittedMessage(true);
    setTimeout(() => setSubmittedMessage(false), 4000);
  };

  const faqs = [
    { q: 'How are Study Battle scores calculated?', a: 'Points scale dynamically based on response speed, accuracy, and active win streaks.' },
    { q: 'Can I restore an offline session?', a: 'Yes, your progress autosaves locally every 10 seconds and syncs via sockets upon reconnection.' },
    { q: 'How do I upgrade my AI Twin diagnostic level?', a: 'Navigate to Control Center -> AI Twin Parameters to toggle cognitive assistance depth.' }
  ];

  const filteredFaqs = faqs.filter(item => 
    item.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#09090b', color: '#fff', fontFamily: "'Inter', sans-serif" }}>
      <Sidebar />
      
      <div style={{ marginLeft: '240px', flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Topbar sidebarWidth={240} />
        
        {/* Centered Main Container Wrapper */}
        <div style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', padding: '40px 24px', boxSizing: 'border-box' }}>
          
          {/* Header & Status Banner */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <span style={{ fontSize: '10px', background: 'rgba(255,255,255,0.04)', padding: '4px 10px', borderRadius: '20px', letterSpacing: '0.06em', color: 'rgba(255,255,255,0.6)', fontWeight: 600 }}>
                HELP & INTEL CENTER
              </span>
              <h1 style={{ margin: '8px 0 0', fontSize: '32px', fontWeight: 400, fontFamily: "'Cormorant Garamond', serif" }}>
                Student Support & <span style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)' }}>Diagnostics</span>
              </h1>
            </div>

            <div style={{ background: '#121215', border: '1px solid rgba(255,255,255,0.06)', padding: '10px 16px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#2ecc71', display: 'inline-block', boxShadow: '0 0 8px rgba(46,204,113,0.5)' }}></span>
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)' }}>All Core Services Operational</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px', alignItems: 'start' }}>
            
            {/* LEFT COLUMN: Submit Ticket & History */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div style={cardStyle}>
                <h3 style={cardHeaderStyle}>Submit Support Ticket</h3>

                {submittedMessage && (
                  <div style={{ background: 'rgba(46, 204, 113, 0.1)', border: '1px solid rgba(46, 204, 113, 0.2)', borderRadius: '8px', padding: '14px 18px', color: '#2ecc71', fontSize: '13px', marginBottom: '20px' }}>
                    ✓ Ticket successfully logged and routed to support queue.
                  </div>
                )}

                <form onSubmit={handleTicketSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={labelStyle}>Category</label>
                      <select value={ticket.category} onChange={e => setTicket({...ticket, category: e.target.value})} style={inputStyle}>
                        <option value="technical">Technical Platform Error</option>
                        <option value="battle">Study Battle Dispute</option>
                        <option value="billing">Account & Access</option>
                        <option value="library">Smart Library Parsing</option>
                      </select>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={labelStyle}>Priority Level</label>
                      <select value={ticket.priority} onChange={e => setTicket({...ticket, priority: e.target.value})} style={inputStyle}>
                        <option value="low">Low Impact</option>
                        <option value="medium">Standard Priority</option>
                        <option value="urgent">Urgent / Blocking Exam</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={labelStyle}>Subject Summary</label>
                    <input type="text" placeholder="Brief statement of the issue..." value={ticket.subject} onChange={e => setTicket({...ticket, subject: e.target.value})} style={inputStyle} required />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={labelStyle}>Detailed Description</label>
                    <textarea rows={4} placeholder="Include context, steps to reproduce, or error codes..." value={ticket.message} onChange={e => setTicket({...ticket, message: e.target.value})} style={{ ...inputStyle, fontFamily: 'inherit', resize: 'vertical' }} required />
                  </div>

                  <button type="submit" style={primaryBtnStyle}>Dispatch Ticket</button>
                </form>
              </div>

              {/* Ticket History Ledger */}
              <div style={cardStyle}>
                <h3 style={cardHeaderStyle}>Recent Ticket History</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {ticketsList.map(t => (
                    <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#19191d', padding: '14px 18px', borderRadius: '10px' }}>
                      <div>
                        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '4px' }}>
                          <span style={{ fontSize: '11px', fontFamily: 'monospace', color: 'rgba(255,255,255,0.5)' }}>{t.id}</span>
                          <span style={{ fontSize: '13px', fontWeight: 500 }}>{t.subject}</span>
                        </div>
                        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>Logged on {t.date}</span>
                      </div>
                      <span style={{ 
                        fontSize: '11px', 
                        padding: '4px 10px', 
                        borderRadius: '6px', 
                        background: t.status === 'Resolved' ? 'rgba(46,204,113,0.1)' : 'rgba(243,156,18,0.1)',
                        color: t.status === 'Resolved' ? '#2ecc71' : '#f39c12'
                      }}>
                        {t.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Knowledge Base & Escalations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div style={cardStyle}>
                <h3 style={cardHeaderStyle}>Knowledge Base Search</h3>
                <input 
                  type="text" 
                  placeholder="Search articles & guides..." 
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  style={{ ...inputStyle, marginBottom: '20px' }}
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {filteredFaqs.length > 0 ? (
                    filteredFaqs.map((faq, index) => (
                      <div key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', paddingBottom: '14px' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: 500, color: '#fff', margin: '0 0 4px 0' }}>{faq.q}</h4>
                        <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', margin: 0, lineHeight: 1.4 }}>{faq.a}</p>
                      </div>
                    ))
                  ) : (
                    <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>No matching documentation found.</span>
                  )}
                </div>
              </div>

              <div style={cardStyle}>
                <h3 style={cardHeaderStyle}>Priority Escalations</h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.6)', margin: '0 0 12px 0', lineHeight: 1.4 }}>For urgent institutional accounts or security emergencies:</p>
                <span style={{ fontFamily: 'monospace', fontSize: '13px', color: '#fff', background: 'rgba(255,255,255,0.04)', padding: '6px 10px', borderRadius: '6px', display: 'inline-block' }}>
                  support@mindbridge.edu
                </span>
              </div>

            </div>

          </div>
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