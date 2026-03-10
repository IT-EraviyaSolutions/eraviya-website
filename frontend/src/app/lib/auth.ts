// Enable dev mode to bypass authentication for development
const DEV_MODE = import.meta.env.MODE === "development"

const AUTH_TOKEN_KEY = "admin_auth_token"
const AUTH_USER_KEY = "admin_user"
const DEV_MODE_KEY = "admin_dev_mode"

export interface AdminUser {
  email: string
  name?: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResponse {
  access_token: string
  token_type: string
  user?: AdminUser
}

// Auth token management
export const authStorage = {
  getToken(): string | null {
    if (DEV_MODE && localStorage.getItem(DEV_MODE_KEY) === "true") {
      return "dev-token"
    }
    return localStorage.getItem(AUTH_TOKEN_KEY)
  },

  setToken(token: string): void {
    localStorage.setItem(AUTH_TOKEN_KEY, token)
  },

  removeToken(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY)
  },

  getUser(): AdminUser | null {
    if (DEV_MODE && localStorage.getItem(DEV_MODE_KEY) === "true") {
      return { email: "admin@eraviya.com", name: "Admin User" }
    }
    const user = localStorage.getItem(AUTH_USER_KEY)
    return user ? JSON.parse(user) : null
  },

  setUser(user: AdminUser | null): void {
    if (user) {
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user))
    } else {
      localStorage.removeItem(AUTH_USER_KEY)
    }
  },

  clear(): void {
    localStorage.removeItem(AUTH_TOKEN_KEY)
    localStorage.removeItem(AUTH_USER_KEY)
    if (DEV_MODE) {
      localStorage.removeItem(DEV_MODE_KEY)
    }
  },

  isAuthenticated(): boolean {
    if (DEV_MODE && localStorage.getItem(DEV_MODE_KEY) === "true") {
      return true
    }
    return !!this.getToken()
  },

  // Enable dev mode for testing without backend
  enableDevMode(): void {
    if (DEV_MODE) {
      localStorage.setItem(DEV_MODE_KEY, "true")
    }
  },

  isDevMode(): boolean {
    return DEV_MODE && localStorage.getItem(DEV_MODE_KEY) === "true"
  },
}

// API helper with auth headers
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000"

export interface ApiResponse<T = unknown> {
  data?: T
  error?: string
  message?: string
}

export async function apiRequest<T = unknown>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = authStorage.getToken()

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "An error occurred" }))
    throw new Error(error.message || error.detail || "Request failed")
  }

  return response.json()
}

// Auth API calls
export const authApi = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const formData = new FormData()
    formData.append("username", credentials.email)
    formData.append("password", credentials.password)

    const response = await fetch(`${API_URL}/api/v1/admin/login`, {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Login failed" }))
      throw new Error(error.message || error.detail || "Invalid credentials")
    }

    const data = await response.json()
    authStorage.setToken(data.access_token)
    authStorage.setUser({ email: credentials.email })
    return data
  },

  async logout(): Promise<void> {
    authStorage.clear()
  },
}
