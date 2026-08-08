import * as SecureStore from 'expo-secure-store'

import {
  configureApiClient,
  configureRealtimeClient,
} from '@social-network/core'

const API_URL = process.env.EXPO_PUBLIC_API_URL
const WS_URL = process.env.EXPO_PUBLIC_WS_URL

if (!API_URL) {
  throw new Error(
    'EXPO_PUBLIC_API_URL is not configured',
  )
}

if (!WS_URL) {
  throw new Error(
    'EXPO_PUBLIC_WS_URL is not configured',
  )
}

export function configureCore() {
  configureApiClient({
    baseUrl: API_URL,

    getToken: () =>
      SecureStore.getItemAsync('token'),
  })

  configureRealtimeClient({
    brokerURL: WS_URL,

    getToken: () =>
      SecureStore.getItemAsync('token'),
  })
}