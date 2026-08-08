import * as SecureStore from 'expo-secure-store'

import {
  type AuthSession,
  useAuthStore,
} from '@social-network/core'

const TOKEN_KEY = 'token'
const SESSION_KEY = 'session'

export async function saveMobileSession(
  session: AuthSession,
) {
  await SecureStore.setItemAsync(
    TOKEN_KEY,
    session.token,
  )

  await SecureStore.setItemAsync(
    SESSION_KEY,
    JSON.stringify(session),
  )

  useAuthStore
    .getState()
    .setSession(session)
}

export async function restoreMobileSession() {
  const storedSession =
    await SecureStore.getItemAsync(
      SESSION_KEY,
    )

  if (!storedSession) {
    return
  }

  try {
    const session =
      JSON.parse(
        storedSession,
      ) as AuthSession

    useAuthStore
      .getState()
      .setSession(session)
  } catch {
    await clearMobileSession()
  }
}

export async function clearMobileSession() {
  await SecureStore.deleteItemAsync(
    TOKEN_KEY,
  )

  await SecureStore.deleteItemAsync(
    SESSION_KEY,
  )

  useAuthStore
    .getState()
    .clearSession()
}

export async function getMobileToken() {
  return SecureStore.getItemAsync(
    TOKEN_KEY,
  )
}