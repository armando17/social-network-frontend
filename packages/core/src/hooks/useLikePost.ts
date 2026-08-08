import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import {
  getApiError,
  likePost,
} from '../api'

import type {
  ApiError,
  LikeResponse,
  Post,
} from '../domain'

import {
  POSTS_QUERY_KEY,
} from './usePosts'

export function useLikePost() {
  const queryClient =
    useQueryClient()

  return useMutation<
    LikeResponse,
    ApiError,
    number
  >({
    mutationFn: async (postId) => {
      try {
        return await likePost(postId)
      } catch (error) {
        throw getApiError(error)
      }
    },

    onSuccess: (response) => {
      queryClient.setQueryData<Post[]>(
        POSTS_QUERY_KEY,
        (posts) => {
          if (!posts) {
            return posts
          }

          return posts.map((post) =>
            post.id === response.postId
              ? {
                  ...post,
                  totalLikes:
                    response.totalLikes,
                  likedByCurrentUser: true,
                }
              : post,
          )
        },
      )
    },
  })
}