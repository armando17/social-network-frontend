import {
  type AuthSession,
  useAuthStore,
} from '@social-network/core'

export function restoreWebSession() {
  const storedSession =
    localStorage.getItem('session')

  if (!storedSession) {
    return
  }

  try {
    const session =
      JSON.parse(storedSession) as AuthSession

    useAuthStore
      .getState()
      .setSession(session)
  } catch {
    localStorage.removeItem('session')
    localStorage.removeItem('token')
  }
}