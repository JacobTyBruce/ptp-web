export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: 'active' | 'alumni' | 'admin'
  graduationYear?: number
  pledgeClass?: string
  phone?: string
  avatarUrl?: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}

export interface Event {
  id: string
  title: string
  description: string
  startDate: string
  endDate: string
  location: string
  isPublic: boolean
  price?: number
  capacity?: number
}
