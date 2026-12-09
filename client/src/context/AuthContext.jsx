
// 'use client'

// import { createContext, useContext, useState, useEffect, useCallback } from 'react'
// import { useRouter } from 'next/navigation'
// import toast from 'react-hot-toast'
// import api from '@/services/api'
// import { decodeJWT } from '@/lib/helpers'
// import { ROUTES, ROLES } from '@/lib/constants'

// const AuthContext = createContext(null)

// export function AuthProvider({ children }) {
//   const [user, setUser]       = useState(null)
//   const [token, setToken]     = useState(() => {
//     // SSR Safe Check for Server-Side compilation execution layers
//     if (typeof window !== 'undefined') {
//       return localStorage.getItem('mb_token')
//     }
//     return null
//   })
//   const [loading, setLoading] = useState(true)
//   const router = useRouter()

//   /* ── Rehydrate on mount ── */
//   useEffect(() => {
//     const stored = localStorage.getItem('mb_token')
//     if (stored) {
//       const decoded = decodeJWT(stored)
//       if (decoded && decoded.exp * 1000 > Date.now()) {
//         setToken(stored)
//         setUser(decoded)
//         if (api.defaults?.headers?.common) {
//           api.defaults.headers.common['Authorization'] = `Bearer ${stored}`
//         }
//       } else {
//         localStorage.removeItem('mb_token')
//       }
//     }
//     setLoading(false)
//   }, [])

//   /* ── Persist token changes ── */
//   useEffect(() => {
//     if (token) {
//       localStorage.setItem('mb_token', token)
//       if (api.defaults?.headers?.common) {
//         api.defaults.headers.common['Authorization'] = `Bearer ${token}`
//       }
//     } else {
//       localStorage.removeItem('mb_token')
//       if (api.defaults?.headers?.common) {
//         delete api.defaults.headers.common['Authorization']
//       }
//     }
//   }, [token])

//   /* ── Register Step 1 data temp storage ── */
//   const saveRegStep1 = useCallback((data) => {
//     if (typeof window !== 'undefined') {
//       sessionStorage.setItem('mb_reg', JSON.stringify(data))
//     }
//   }, [])

//   const getRegStep1 = useCallback(() => {
//     if (typeof window === 'undefined') return {}
//     try { return JSON.parse(sessionStorage.getItem('mb_reg') || '{}') }
//     catch { return {} }
//   }, [])

//   /* ── Student Register ── */
//   const register = useCallback(async (step1Data, step2Data) => {
//     setLoading(true)
//     try {
//       const payload = { ...step1Data, ...step2Data }
//       const { data } = await api.post('/auth/register', payload)
      
//       const registrationToken = data.access_token || data.token
      
//       if (registrationToken) {
//         setToken(registrationToken)
//         setUser(decodeJWT(registrationToken))
//       }
      
//       if (typeof window !== 'undefined') {
//         sessionStorage.removeItem('mb_reg')
//       }
      
//       toast.success(data.message || 'Welcome to MindBridge!')
      
//       if (!registrationToken) {
//         router.push(ROUTES.LOGIN)
//       } else {
//         router.push(ROUTES.DASHBOARD)
//       }
//     } catch (err) {
//       const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Registration failed'
//       toast.error(errorMsg)
//       throw err
//     } finally {
//       setLoading(false)
//     }
//   }, [router])

//   /* ── Student Login ── */
//   const login = useCallback(async (email, password) => {
//     setLoading(true)
//     try {
//       const { data } = await api.post('/auth/login', { email, password })
      
//       const activeToken = data.access_token || data.token
//       setToken(activeToken)
//       setUser(decodeJWT(activeToken))
      
//       toast.success(`Welcome back, ${data.user?.full_name?.split(' ')[0] || ''}!`)
//       router.push(ROUTES.DASHBOARD)
//     } catch (err) {
//       const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Invalid credentials'
//       toast.error(errorMsg)
//       throw err
//     } finally {
//       setLoading(false)
//     }
//   }, [router])

//   /* ── Admin Login ── */
//   const adminLogin = useCallback(async (adminId, securityKey) => {
//     setLoading(true)
//     try {
//       const { data } = await api.post('/auth/admin/login', { admin_id: adminId, password: securityKey })
      
//       const activeToken = data.access_token || data.token
//       setToken(activeToken)
//       setUser(decodeJWT(activeToken))
      
//       router.push(ROUTES.ADMIN)
//     } catch (err) {
//       const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Access denied'
//       toast.error(errorMsg)
//       throw err
//     } finally {
//       setLoading(false)
//     }
//   }, [router])

//   /* ── Logout ── */
//   const logout = useCallback(() => {
//     setToken(null)
//     setUser(null)
//     router.push(ROUTES.LOGIN)
//     toast.success('Logged out successfully')
//   }, [router])

//   /* ── Derived states ── */
//   const isAuthenticated = !!token && !!user
//   const isAdmin = user?.role === ROLES.ADMIN
//   const isStudent = user?.role === ROLES.STUDENT

//   return (
//     <AuthContext.Provider value={{
//       user, token, loading,
//       isAuthenticated, isAdmin, isStudent,
//       login, adminLogin, logout, register,
//       saveRegStep1, getRegStep1,
//       setUser,
//     }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export const useAuth = () => {
//   const ctx = useContext(AuthContext)
//   if (!ctx) throw new Error('useAuth must be inside AuthProvider')
//   return ctx
// }










'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import api from '@/services/api'
import { decodeJWT } from '@/lib/helpers'
import { ROUTES, ROLES } from '@/lib/constants'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [token, setToken]     = useState(() => {
    // SSR Safe Check for Server-Side compilation execution layers
    if (typeof window !== 'undefined') {
      return localStorage.getItem('mb_token') || localStorage.getItem('authToken')
    }
    return null
  })
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  const hydrateUserFromStorage = useCallback(() => {
    if (typeof window === 'undefined') return null

    const storedToken = localStorage.getItem('mb_token') || localStorage.getItem('authToken')
    const storedUser = localStorage.getItem('current_user')

    if (!storedToken) return null

    const decoded = decodeJWT(storedToken)
    if (!decoded) {
      localStorage.removeItem('mb_token')
      localStorage.removeItem('authToken')
      localStorage.removeItem('mb_refresh_token')
      localStorage.removeItem('current_user')
      return null
    }

    let resolvedUser = null
    try {
      if (storedUser) {
        resolvedUser = JSON.parse(storedUser)
      }
    } catch {
      resolvedUser = null
    }

    const mergedUser = {
      ...decoded,
      ...(resolvedUser || {}),
      id: resolvedUser?.id || decoded.sub || decoded.user_id || decoded.id || decoded.identity,
      email: resolvedUser?.email || decoded.email || '',
      full_name: resolvedUser?.full_name || decoded.full_name || resolvedUser?.name || decoded.name || '',
      role: resolvedUser?.role || decoded.role || 'student',
    }

    setToken(storedToken)
    setUser(mergedUser)

    localStorage.setItem('mb_token', storedToken)

    if (api.defaults?.headers?.common) {
      api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
    }

    return mergedUser
  }, [])

  /* ── Rehydrate on mount ── */
  useEffect(() => {
    hydrateUserFromStorage()
    setLoading(false)
  }, [hydrateUserFromStorage])

  useEffect(() => {
    const handleExpiredSession = () => {
      setToken(null)
      setUser(null)
      router.replace(ROUTES.LOGIN)
    }

    window.addEventListener('mindbridge:auth-expired', handleExpiredSession)
    return () => window.removeEventListener('mindbridge:auth-expired', handleExpiredSession)
  }, [router])

  /* ── Persist token changes ── */
  useEffect(() => {
    if (token) {
      localStorage.setItem('mb_token', token)
      if (api.defaults?.headers?.common) {
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      }
    } else {
      localStorage.removeItem('mb_token')
      localStorage.removeItem('authToken')
      localStorage.removeItem('mb_refresh_token')
      localStorage.removeItem('current_user')
      if (api.defaults?.headers?.common) {
        delete api.defaults.headers.common['Authorization']
      }
    }
  }, [token])

  /* ── Register Step 1 data temp storage ── */
  const saveRegStep1 = useCallback((data) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('mb_reg', JSON.stringify(data))
    }
  }, [])

  const getRegStep1 = useCallback(() => {
    if (typeof window === 'undefined') return {}
    try { return JSON.parse(sessionStorage.getItem('mb_reg') || '{}') }
    catch { return {} }
  }, [])

  /* ── Student Register ── */
  const register = useCallback(async (step1Data, step2Data) => {
    setLoading(true)
    try {
      const payload = { ...step1Data, ...step2Data }
      const { data } = await api.post('/auth/register', payload)
      
      const registrationToken = data.access_token || data.token
      
      if (registrationToken) {
        const resolvedUser = {
          ...(data.user || {}),
          ...decodeJWT(registrationToken),
          id: data.user?.id || decodeJWT(registrationToken)?.sub || decodeJWT(registrationToken)?.identity,
          email: data.user?.email || decodeJWT(registrationToken)?.email || '',
          full_name: data.user?.full_name || data.user?.name || decodeJWT(registrationToken)?.full_name || '',
          role: data.user?.role || decodeJWT(registrationToken)?.role || 'student',
        }

        setToken(registrationToken)
        setUser(resolvedUser)
        if (data.refresh_token) localStorage.setItem('mb_refresh_token', data.refresh_token)
        localStorage.setItem('current_user', JSON.stringify(resolvedUser))
      }
      
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('mb_reg')
      }
      
      toast.success(data.message || 'Welcome to MindBridge!')
      
      if (!registrationToken) {
        router.push(ROUTES.LOGIN)
      } else {
        router.push(ROUTES.DASHBOARD)
      }
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Registration failed'
      toast.error(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [router])

  /* ── Student Login ── */
  const login = useCallback(async (email, password) => {
    setLoading(true)
    try {
      const response = await api.post('/auth/login', { email, password })
      if (response.error) {
        throw new Error(response.message || 'Invalid credentials')
      }

      const { data } = response
      if (data?.mfa_required) return data
      if (!data?.access_token && !data?.token) {
        throw new Error(data?.error || data?.message || 'Login failed')
      }
      
      const activeToken = data.access_token || data.token
      const resolvedUser = {
        ...(data.user || {}),
        ...decodeJWT(activeToken),
        id: data.user?.id || decodeJWT(activeToken)?.sub || decodeJWT(activeToken)?.identity,
        email: data.user?.email || decodeJWT(activeToken)?.email || email,
        full_name: data.user?.full_name || data.user?.name || decodeJWT(activeToken)?.full_name || '',
        role: data.user?.role || decodeJWT(activeToken)?.role || 'student',
      }

      setToken(activeToken)
      setUser(resolvedUser)
      if (data.refresh_token) localStorage.setItem('mb_refresh_token', data.refresh_token)
      localStorage.setItem('current_user', JSON.stringify(resolvedUser))
      
      toast.success(`Welcome back, ${resolvedUser.full_name?.split(' ')[0] || ''}!`)
      if (data.security_notice) toast.error(data.security_notice)
      router.push(ROUTES.DASHBOARD)
      return { authenticated: true }
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.response?.data?.message || err.message || 'Invalid credentials'
      toast.error(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [router])

  const completeTwoFactorLogin = useCallback(async (challengeId, code) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/login/verify-2fa', {
        challenge_id: challengeId,
        code,
      })
      const activeToken = data.access_token
      if (!activeToken || !data.refresh_token) {
        throw new Error(data.error || data.message || 'Two-factor verification failed')
      }

      const decoded = decodeJWT(activeToken)
      const resolvedUser = {
        ...(data.user || {}),
        ...decoded,
        id: data.user?.id || decoded?.sub || decoded?.identity,
        email: data.user?.email || decoded?.email || '',
        full_name: data.user?.full_name || data.user?.name || decoded?.full_name || '',
        role: data.user?.role || decoded?.role || 'student',
      }
      setToken(activeToken)
      setUser(resolvedUser)
      localStorage.setItem('mb_refresh_token', data.refresh_token)
      localStorage.setItem('current_user', JSON.stringify(resolvedUser))
      toast.success(`Welcome back, ${resolvedUser.full_name?.split(' ')[0] || ''}!`)
      if (data.security_notice) toast.error(data.security_notice)
      router.push(ROUTES.DASHBOARD)
    } finally {
      setLoading(false)
    }
  }, [router])

  /* ── Admin Login ── */
  const adminLogin = useCallback(async (adminId, securityKey) => {
    setLoading(true)
    try {
      const { data } = await api.post('/auth/admin/login', { admin_id: adminId, password: securityKey })
      
      const activeToken = data.access_token || data.token
      const resolvedUser = {
        ...(data.user || {}),
        ...decodeJWT(activeToken),
        id: data.user?.id || decodeJWT(activeToken)?.sub || decodeJWT(activeToken)?.identity,
        email: data.user?.email || decodeJWT(activeToken)?.email || adminId,
        full_name: data.user?.full_name || data.user?.name || decodeJWT(activeToken)?.full_name || '',
        role: data.user?.role || decodeJWT(activeToken)?.role || 'admin',
      }

      setToken(activeToken)
      setUser(resolvedUser)
      if (data.refresh_token) localStorage.setItem('mb_refresh_token', data.refresh_token)
      localStorage.setItem('current_user', JSON.stringify(resolvedUser))
      
      router.push(ROUTES.ADMIN)
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.response?.data?.message || 'Access denied'
      toast.error(errorMsg)
      throw err
    } finally {
      setLoading(false)
    }
  }, [router])

  /* ── Logout ── */
  const logout = useCallback(({ skipServer = false } = {}) => {
    if (!skipServer) {
      const refreshToken = localStorage.getItem('mb_refresh_token')
      api.post('/auth/logout', { refresh_token: refreshToken })
        .then((response) => {
          if (response.error) console.error('Could not revoke the current session:', response.message)
        })
        .catch((error) => console.error('Could not revoke the current session:', error))
    }

    setToken(null)
    setUser(null)
    router.push(ROUTES.LOGIN)
    toast.success('Logged out successfully')
  }, [router])

  const updateAuthTokens = useCallback(({ access_token, refresh_token }) => {
    if (!access_token) throw new Error('The server did not return an access token.')
    localStorage.setItem('mb_token', access_token)
    if (refresh_token) localStorage.setItem('mb_refresh_token', refresh_token)
    if (api.defaults?.headers?.common) {
      api.defaults.headers.common.Authorization = `Bearer ${access_token}`
    }
    setToken(access_token)
  }, [])

  /* ── Derived states ── */
  const isAuthenticated = !!token && !!user
  const isAdmin = user?.role === ROLES.ADMIN
  const isStudent = user?.role === ROLES.STUDENT

  return (
    <AuthContext.Provider value={{
      user, token, loading,
      isAuthenticated, isAdmin, isStudent,
      login, completeTwoFactorLogin, adminLogin, logout, updateAuthTokens, register,
      saveRegStep1, getRegStep1,
      setUser,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}