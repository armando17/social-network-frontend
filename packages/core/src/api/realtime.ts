import {
  Client,
  type StompSubscription,
} from '@stomp/stompjs'

import type { LikeEvent } from '../domain'

export interface RealtimeConfig {
  brokerURL: string

  getToken?: () =>
    string | null | Promise<string | null>
}

interface PostSubscription {
  callbacks: Set<
    (event: LikeEvent) => void
  >

  stompSubscription?: StompSubscription
}

let client: Client | null = null

const postSubscriptions =
  new Map<number, PostSubscription>()

function createStompSubscription(
  postId: number,
  subscription: PostSubscription,
) {
  if (!client?.connected) {
    return
  }

  if (subscription.stompSubscription) {
    return
  }

  subscription.stompSubscription =
    client.subscribe(
      `/topic/publicaciones/${postId}/likes`,
      (message) => {
        const event =
          JSON.parse(
            message.body,
          ) as LikeEvent

        subscription.callbacks.forEach(
          (callback) => {
            callback(event)
          },
        )
      },
    )
}

export function configureRealtimeClient(
  config: RealtimeConfig,
) {
  client = new Client({
  brokerURL: config.brokerURL,

  reconnectDelay: 5000,

  // Workaround específico para React Native.
  forceBinaryWSFrames: true,
  appendMissingNULLonIncoming: true,

  debug: (message) => {
    console.log('[STOMP]', message)
  },

  beforeConnect: async () => {
    console.log(
      '[STOMP] Intentando conectar a:',
      config.brokerURL,
    )

    const token =
      await config.getToken?.()

    if (token && client) {
      client.connectHeaders = {
        Authorization: `Bearer ${token}`,
      }
    }
  },

  onConnect: () => {
    console.log('[STOMP] ✅ CONECTADO')

    postSubscriptions.forEach(
      (subscription, postId) => {
        console.log(
          '[STOMP] Suscribiendo al post:',
          postId,
        )

        createStompSubscription(
          postId,
          subscription,
        )
      },
    )
  },

  onStompError: (frame) => {
    console.error(
      '[STOMP] ❌ Error:',
      frame.headers.message,
      frame.body,
    )
  },

  onWebSocketError: (event) => {
    console.error(
      '[WebSocket] ❌ Error:',
      event,
    )
  },

  onWebSocketClose: (event) => {
    console.log(
      '[WebSocket] Cerrado:',
      event.code,
      event.reason,
    )

    postSubscriptions.forEach(
      (subscription) => {
        subscription.stompSubscription =
          undefined
      },
    )
  },
})
}

export function connectRealtime() {
  if (!client) {
    throw new Error(
      'Realtime client has not been configured',
    )
  }

  if (!client.active) {
    client.activate()
  }
}

export async function disconnectRealtime() {
  if (!client) {
    return
  }

  postSubscriptions.forEach(
    (subscription) => {
      subscription.stompSubscription?.unsubscribe()
      subscription.stompSubscription =
        undefined
    },
  )

  if (client.active) {
    await client.deactivate()
  }
}

export function subscribeToPostLikes(
  postId: number,
  callback: (event: LikeEvent) => void,
) {
  let subscription =
    postSubscriptions.get(postId)

  if (!subscription) {
    subscription = {
      callbacks: new Set(),
    }

    postSubscriptions.set(
      postId,
      subscription,
    )
  }

  subscription.callbacks.add(
    callback,
  )

  function createStompSubscription(
  postId: number,
  subscription: PostSubscription,
) {
  if (!client?.connected) {
    console.log(
      `[STOMP] Post ${postId}: esperando conexión`,
    )

    return
  }

  if (subscription.stompSubscription) {
    return
  }

  const destination =
    `/topic/publicaciones/${postId}/likes`

  console.log(
    '[STOMP] SUBSCRIBE:',
    destination,
  )

  subscription.stompSubscription =
  client.subscribe(
    destination,
    (message) => {
      console.log(
        '[STOMP] 🔥 MESSAGE',
        message.body,
      )

      const event =
        JSON.parse(
          message.body,
        ) as LikeEvent

      subscription.callbacks.forEach(
        (callback) => callback(event),
      )
    },
  )
}

  return () => {
    const currentSubscription =
      postSubscriptions.get(postId)

    if (!currentSubscription) {
      return
    }

    currentSubscription.callbacks.delete(
      callback,
    )

    if (
      currentSubscription.callbacks.size ===
      0
    ) {
      currentSubscription
        .stompSubscription
        ?.unsubscribe()

      postSubscriptions.delete(postId)
    }
  }
}