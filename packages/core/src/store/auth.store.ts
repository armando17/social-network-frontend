import { create } from 'zustand'

export interface AuthSession {
  userId: number
  email: string
  role: string
  token: string
  tokenType: string
}

interface AuthState {
  session: AuthSession | null
  isAuthenticated: boolean

  setSession: (session: AuthSession) => void
  clearSession: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  isAuthenticated: false,

  setSession: (session) =>
    set({
      session,
      isAuthenticated: true,
    }),

  clearSession: () =>
    set({
      session: null,
      isAuthenticated: false,
    }),
}))