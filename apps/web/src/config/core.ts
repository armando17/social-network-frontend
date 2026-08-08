import {
  configureApiClient,
  configureRealtimeClient,
} from '@social-network/core'

const apiUrl =
  import.meta.env.VITE_API_URL ??
  'http://127.0.0.1:443'

const websocketUrl =
  import.meta.env.VITE_WS_URL ??
  'ws://127.0.0.1:8003/ws'

export function configureCore() {
  configureApiClient({
    baseUrl: apiUrl,
    getToken: () =>
      localStorage.getItem('token'),
  })

  configureRealtimeClient({
    brokerURL: websocketUrl,
    getToken: () =>
      localStorage.getItem('token'),
  })
}