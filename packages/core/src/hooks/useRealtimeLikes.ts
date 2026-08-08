import { useEffect } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import {
  connectRealtime,
  subscribeToPostLikes,
} from '../api'

import type {
  LikeEvent,
  Post,
} from '../domain'

import { useAuthStore } from '../store'
import { POSTS_QUERY_KEY } from './usePosts'

export function useRealtimeLikes(
  postIds: number[],
) {
  const queryClient = useQueryClient()

  const currentUserId = useAuthStore(
    (state) => state.session?.userId,
  )

  const postIdsKey = postIds.join(',')

  useEffect(() => {
    if (!postIdsKey) {
      return
    }

    connectRealtime()

    const ids = postIdsKey
      .split(',')
      .map(Number)

    const unsubscribeFunctions =
      ids.map((postId) =>
        subscribeToPostLikes(
          postId,
          (event: LikeEvent) => {
            console.log(
              '[REALTIME] Evento recibido:',
              event,
            )

            queryClient.setQueryData<Post[]>(
              POSTS_QUERY_KEY,
              (posts) => {
                if (!posts) {
                  return posts
                }

                return posts.map((post) => {
                  if (
                    post.id !==
                    event.publicacionId
                  ) {
                    return post
                  }

                  return {
                    ...post,

                    totalLikes:
                      event.totalLikes,

                    likedByCurrentUser:
                      event.usuarioId ===
                      currentUserId
                        ? event.liked
                        : post.likedByCurrentUser,
                  }
                })
              },
            )
          },
        ),
      )

    return () => {
      unsubscribeFunctions.forEach(
        (unsubscribe) => {
          unsubscribe()
        },
      )
    }
  }, [
    postIdsKey,
    currentUserId,
    queryClient,
  ])
}