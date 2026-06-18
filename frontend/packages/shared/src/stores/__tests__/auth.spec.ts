import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '../auth'
import type { User } from '../../types'

const mockUser: User = {
  id: '1',
  email: 'test@uahpikes.com',
  firstName: 'Test',
  lastName: 'User',
  role: 'active',
}

describe('useAuthStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('starts unauthenticated', () => {
    const auth = useAuthStore()
    expect(auth.isAuthenticated).toBe(false)
    expect(auth.user).toBeNull()
    expect(auth.token).toBeNull()
  })

  it('setSession authenticates the user', () => {
    const auth = useAuthStore()
    auth.setSession(mockUser, 'test-token')
    expect(auth.isAuthenticated).toBe(true)
    expect(auth.user?.email).toBe('test@uahpikes.com')
    expect(auth.token).toBe('test-token')
  })

  it('setSession persists the token to localStorage', () => {
    const auth = useAuthStore()
    auth.setSession(mockUser, 'test-token')
    expect(localStorage.getItem('auth_token')).toBe('test-token')
  })

  it('clearSession logs out and removes token', () => {
    const auth = useAuthStore()
    auth.setSession(mockUser, 'test-token')
    auth.clearSession()
    expect(auth.isAuthenticated).toBe(false)
    expect(auth.user).toBeNull()
    expect(auth.token).toBeNull()
    expect(localStorage.getItem('auth_token')).toBeNull()
  })

  it('isActive is true for active role', () => {
    const auth = useAuthStore()
    auth.setSession({ ...mockUser, role: 'active' }, 'tok')
    expect(auth.isActive).toBe(true)
    expect(auth.isAlumni).toBe(false)
  })

  it('isAlumni is true for alumni role', () => {
    const auth = useAuthStore()
    auth.setSession({ ...mockUser, role: 'alumni' }, 'tok')
    expect(auth.isAlumni).toBe(true)
    expect(auth.isActive).toBe(false)
  })

  it('admin role satisfies both isActive and isAlumni', () => {
    const auth = useAuthStore()
    auth.setSession({ ...mockUser, role: 'admin' }, 'tok')
    expect(auth.isActive).toBe(true)
    expect(auth.isAlumni).toBe(true)
    expect(auth.isAdmin).toBe(true)
  })
})
