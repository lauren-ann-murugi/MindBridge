
'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import api from '@/services/api'

export default function Login() {
  const { login, completeTwoFactorLogin } = useAuth()
  const [email, setEmail]     = useState('')
  const [password, setPw]     = useState('')
  const [showPw, setShowPw]   = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [challengeId, setChallengeId] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [resetMode, setResetMode] = useState(false)
  const [resetChallengeId, setResetChallengeId] = useState('')
  const [resetUnavailable, setResetUnavailable] = useState(false)
  const [resetCode, setResetCode] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [notice, setNotice] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { 
      setError('Please fill in all fields')
      return 
    }
    setLoading(true)
    try { 
      const result = await login(email, password)
      if (result?.mfa_required) {
        setChallengeId(result.challenge_id)
        setLoading(false)
      }
    } catch (err) { 
      setError(err.response?.data?.error || err.response?.data?.message || err.message || 'Invalid credentials')
      setLoading(false) 
    }
  }

  const handleTwoFactorSubmit = async (event) => {
    event.preventDefault()
    setError('')
    if (!/^\d{6}$/.test(verificationCode)) {
      setError('Enter the 6-digit code from your authenticator app.')
      return
    }
    setLoading(true)
    try {
      await completeTwoFactorLogin(challengeId, verificationCode)
    } catch (err) {
      setError(err.response?.data?.error || err.response?.data?.message || err.message || 'Could not verify the code.')
      setLoading(false)
    }
  }

  const handleResetRequest = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    if (!email.trim()) {
      setError('Enter the email address you use to sign in.')
      return
    }
    setLoading(true)
    try {
      const response = await api.post('/auth/password-reset/request', { email })
      if (response.error) throw new Error(response.message || 'Could not request a password reset.')
      setResetUnavailable(!response.data.email_delivery_configured)
      setResetChallengeId(response.data.email_delivery_configured ? response.data.challenge_id : '')
      setNotice(response.data.email_delivery_configured
        ? 'If your account has a verified recovery email, a code will be sent. Check your inbox; requests are limited to one per minute. Contact support if you cannot access your account.'
        : 'Email recovery is not available right now. Contact support for help restoring access.')
    } catch (requestError) {
      setError(requestError.message || 'Could not request a password reset.')
    } finally {
      setLoading(false)
    }
  }

  const handleResetConfirm = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    if (!/^\d{6}$/.test(resetCode)) {
      setError('Enter the 6-digit recovery code.')
      return
    }
    if (newPassword.length < 8 || newPassword.length > 128) {
      setError('Use a new password between 8 and 128 characters.')
      return
    }
    setLoading(true)
    try {
      const response = await api.post('/auth/password-reset/confirm', {
        challenge_id: resetChallengeId,
        code: resetCode,
        new_password: newPassword,
      })
      if (response.error) throw new Error(response.message || 'Could not reset your password.')
      setResetMode(false)
      setResetChallengeId('')
      setResetUnavailable(false)
      setResetCode('')
      setNewPassword('')
      setPw('')
      setNotice(response.data.security_notice
        ? `${response.data.message} ${response.data.security_notice}`
        : 'Password reset. You can now sign in with your new password.')
    } catch (requestError) {
      setError(requestError.message || 'Could not reset your password.')
    } finally {
      setLoading(false)
    }
  }

  const returnToSignIn = () => {
    setChallengeId('')
    setVerificationCode('')
    setResetMode(false)
    setResetChallengeId('')
    setResetUnavailable(false)
    setResetCode('')
    setNewPassword('')
    setError('')
    setNotice('')
  }

  return (
    <div style={{ minHeight:'100vh', background:'#000', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden', fontFamily:"'DM Sans',sans-serif", padding:'2rem 1.5rem' }}>
      {/* Rays */}
      <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none' }}>
        {[{ top:'30%',o:.022,h:90 },{ top:'50%',o:.016,h:120 },{ top:'68%',o:.012,h:55 }].map((r,i)=>(
          <div key={i} style={{ position:'absolute', left:'-10%', width:'130%', top:r.top, height:r.h, background:`linear-gradient(90deg,transparent 10%,rgba(255,255,255,${r.o}) 50%,transparent 90%)`, transform:'rotate(32deg)' }}/>
        ))}
      </div>

      {/* Logo */}
      <div style={{ position:'absolute', top:20, left:28, display:'flex', alignItems:'center', zIndex:10 }}>
        <div style={{ position: 'relative', width: '150px', height: '100px' }}>
          <Image 
            src="/Laura2.png" 
            alt="MindBridge Logo" 
            fill
            priority
            sizes="100px"
            style={{ objectFit: 'contain' }}
          />
        </div>
      </div>

      <div style={{ position:'relative', zIndex:10, width:'100%', maxWidth:420, animation:'slideUp 0.4s ease both' }}>
        <style>{`@keyframes slideUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}`}</style>

        <div style={{ textAlign:'center', marginBottom:'2.5rem' }}>
          <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:'clamp(2.25rem,5vw,3.5rem)', fontWeight:400, color:'#fff', margin:0 }}>{resetMode ? 'Reset your password' : challengeId ? 'Verify it’s you' : 'Welcome back'}</h1>
          <p style={{ color:'rgba(255,255,255,0.4)', fontSize:'14px', marginTop:'0.6rem' }}>{resetMode ? resetChallengeId ? 'Enter the recovery code sent to your verified recovery email.' : 'Enter your sign-in email to request a recovery code.' : challengeId ? 'Enter the current code from your authenticator app.' : 'Sign in to continue your journey'}</p>
        </div>

        <form onSubmit={resetMode ? resetUnavailable ? event => event.preventDefault() : resetChallengeId ? handleResetConfirm : handleResetRequest : challengeId ? handleTwoFactorSubmit : handleSubmit} style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.09)', borderRadius:14, padding:'2.25rem', backdropFilter:'blur(8px)' }}>
          {error && (
            <div style={{ background:'rgba(248,113,113,0.1)', border:'1px solid rgba(248,113,113,0.3)', borderRadius:8, padding:'10px 14px', fontSize:'13px', color:'#f87171', marginBottom:'1.5rem' }}>{error}</div>
          )}
          {notice && (
            <div role="status" style={{ background:'rgba(52,211,153,0.08)', border:'1px solid rgba(52,211,153,0.2)', borderRadius:8, padding:'10px 14px', fontSize:'12px', color:'#a7f3d0', marginBottom:'1.5rem', lineHeight:1.55 }}>{notice}</div>
          )}

          {(!challengeId || resetMode) && <div style={{ marginBottom:'1.5rem' }}>
            <label style={{ display:'block', fontSize:'10px', letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:8, fontWeight:500 }}>Email Address</label>
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="name@institution.edu" autoComplete="email" readOnly={resetMode && Boolean(resetChallengeId)}
              style={{ width:'100%', background:'transparent', border:'1px solid rgba(255,255,255,0.12)', borderRadius:8, padding:'12px 14px', color:'#fff', fontSize:'14px', outline:'none', boxSizing:'border-box', transition:'border-color 0.15s' }}
              onFocus={e=>e.target.style.borderColor='rgba(255,255,255,0.35)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.12)'}
            />
          </div>}

          {!resetMode && !challengeId ? (
            <div style={{ marginBottom:'2rem' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8 }}>
                <label style={{ fontSize:'10px', letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', fontWeight:500 }}>Password</label>
                <button type="button" onClick={() => { setResetMode(true); setResetUnavailable(false); setError(''); setNotice(''); }} style={{ padding:0, border:0, color:'rgba(255,255,255,0.55)', background:'transparent', fontSize:'11.5px', cursor:'pointer' }}>
                  Forgot password?
                </button>
              </div>
              <div style={{ position:'relative' }}>
                <input value={password} onChange={e=>setPw(e.target.value)} type={showPw?'text':'password'} placeholder="••••••••" autoComplete="current-password"
                  style={{ width:'100%', background:'transparent', border:'1px solid rgba(255,255,255,0.12)', borderRadius:8, padding:'12px 40px 12px 14px', color:'#fff', fontSize:'14px', outline:'none', boxSizing:'border-box', transition:'border-color 0.15s' }}
                  onFocus={e=>e.target.style.borderColor='rgba(255,255,255,0.35)'} onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.12)'}
                />
                <button type="button" onClick={()=>setShowPw(p=>!p)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'rgba(255,255,255,0.4)', display:'flex' }}>
                  {showPw ? <EyeOff size={16}/> : <Eye size={16}/>}
                </button>
              </div>
            </div>
          ) : !resetMode ? (
            <div style={{ marginBottom:'2rem' }}>
              <label htmlFor="authenticator-code" style={{ display:'block', fontSize:'10px', letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:8, fontWeight:500 }}>Authenticator code</label>
              <input
                id="authenticator-code"
                value={verificationCode}
                onChange={event => setVerificationCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                inputMode="numeric"
                pattern="[0-9]{6}"
                autoComplete="one-time-code"
                autoFocus
                required
                style={{ width:'100%', background:'transparent', border:'1px solid rgba(255,255,255,0.12)', borderRadius:8, padding:'12px 14px', color:'#fff', fontSize:'20px', letterSpacing:'0.35em', outline:'none', boxSizing:'border-box', textAlign:'center' }}
              />
            </div>
          ) : null}

          {resetMode && resetChallengeId && (
            <>
              <div style={{ marginBottom:'1.25rem' }}>
                <label htmlFor="password-reset-code" style={{ display:'block', fontSize:'10px', letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:8, fontWeight:500 }}>Recovery code</label>
                <input id="password-reset-code" value={resetCode} onChange={event => setResetCode(event.target.value.replace(/\D/g, '').slice(0, 6))} inputMode="numeric" autoComplete="one-time-code" required
                  style={{ width:'100%', background:'transparent', border:'1px solid rgba(255,255,255,0.12)', borderRadius:8, padding:'12px 14px', color:'#fff', fontSize:'18px', letterSpacing:'0.3em', outline:'none', boxSizing:'border-box', textAlign:'center' }}
                />
              </div>
              <div style={{ marginBottom:'2rem' }}>
                <label htmlFor="new-password" style={{ display:'block', fontSize:'10px', letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.4)', marginBottom:8, fontWeight:500 }}>New password</label>
                <input id="new-password" value={newPassword} onChange={event => setNewPassword(event.target.value)} type="password" autoComplete="new-password" minLength={8} maxLength={128} required
                  style={{ width:'100%', background:'transparent', border:'1px solid rgba(255,255,255,0.12)', borderRadius:8, padding:'12px 14px', color:'#fff', fontSize:'14px', outline:'none', boxSizing:'border-box' }}
                />
              </div>
            </>
          )}

          <button type="submit" disabled={loading || (resetMode && resetUnavailable)}
            style={{ width:'100%', background: loading?'rgba(255,255,255,0.7)':'#fff', color:'#000', border:'none', borderRadius:9, padding:'13px', fontSize:'14px', fontWeight:500, cursor: loading?'wait':'pointer', transition:'all 0.15s' }}
          >
            {loading ? 'Please wait…' : resetMode ? resetUnavailable ? 'Email recovery unavailable' : resetChallengeId ? 'Reset password' : 'Send recovery code' : challengeId ? 'Verify and continue' : 'Sign In'}
          </button>

          {resetMode || challengeId ? (
            <button type="button" onClick={returnToSignIn} style={{ display:'block', margin:'1.25rem auto 0', padding:0, border:0, color:'rgba(255,255,255,0.6)', background:'transparent', fontSize:12, cursor:'pointer' }}>
              Back to sign in
            </button>
          ) : (
            <p style={{ textAlign:'center', marginTop:'1.25rem', fontSize:'13px', color:'rgba(255,255,255,0.35)', marginBottom:0 }}>
              New to MindBridge? <Link href="/register/step1" style={{ color:'rgba(255,255,255,0.75)', textDecoration:'none' }}>Create account</Link>
            </p>
          )}
        </form>
      </div>
    </div>
  )
}