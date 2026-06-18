import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

export function useApi() {
  const auth = useAuthStore()
  const loading = ref(false)
  const error = ref<string | null>(null)

  const BASE_URL = import.meta.env.VITE_API_URL as string

  async function get<T>(path: string): Promise<T | null> {
    return request<T>(path, { method: 'GET' })
  }

  async function post<T>(path: string, body: unknown): Promise<T | null> {
    return request<T>(path, { method: 'POST', body: JSON.stringify(body) })
  }

  async function put<T>(path: string, body: unknown): Promise<T | null> {
    return request<T>(path, { method: 'PUT', body: JSON.stringify(body) })
  }

  async function del<T>(path: string): Promise<T | null> {
    return request<T>(path, { method: 'DELETE' })
  }

  async function request<T>(path: string, options: RequestInit = {}): Promise<T | null> {
    loading.value = true
    error.value = null
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      if (auth.token) {
        headers['Authorization'] = `Bearer ${auth.token}`
      }
      const res = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers: { ...headers, ...(options.headers as Record<string, string>) },
      })
      if (!res.ok) {
        const text = await res.text()
        throw new Error(text || `HTTP ${res.status}`)
      }
      return res.json() as Promise<T>
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Unknown error'
      return null
    } finally {
      loading.value = false
    }
  }

  return { loading, error, get, post, put, del }
}
