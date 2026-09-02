'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import LoadingSpinner from './LoadingSpinner'
import { API_URL } from '@/lib/constants'

export default function AdminRoute({ children }) {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const checkAdminAuth = async () => {
      try {
        const token = localStorage.getItem('mb_token')
        
        if (!token) {
          router.push('/admin-login')
          return
        }

        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })

        if (response.ok) {
          const user = await response.json()
          
          if (user.role !== 'admin') {
            router.push('/unauthorized')
            return
          }
          
          setIsAuthorized(true)
        } else {
          localStorage.removeItem('mb_token')
          localStorage.removeItem('current_user')
          router.push('/admin-login')
        }
      } catch (error) {
        console.error('Admin auth check failed:', error)
        router.push('/admin-login')
      } finally {
        setIsLoading(false)
      }
    }

    checkAdminAuth()
  }, [router])

  if (isLoading) {
    return <LoadingSpinner fullScreen />
  }

  if (!isAuthorized) {
    return null
  }

  return children
}