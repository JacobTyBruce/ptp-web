import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '../types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('auth_token'))

  const isAuthenticated = computed(() => !!token.value)
  const isActive = computed(() => user.value?.role === 'active' || user.value?.role === 'admin')
  const isAlumni = computed(() => user.value?.role === 'alumni' || user.value?.role === 'admin')
  const isAdmin = computed(() => user.value?.role === 'admin')

  function setSession(newUser: User, newToken: string) {
    user.value = newUser
    token.value = newToken
    localStorage.setItem('auth_token', newToken)
  }

  function clearSession() {
    user.value = null
    token.value = null
    localStorage.removeItem('auth_token')
  }

  return {
    user,
    token,
    isAuthenticated,
    isActive,
    isAlumni,
    isAdmin,
    setSession,
    clearSession,
  }
})
