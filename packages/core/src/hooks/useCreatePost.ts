import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query'

import {
  createPost,
  getApiError,
} from '../api'

import type {
  ApiError,
  CreatePostRequest,
  Post,
} from '../domain'

import {
  POSTS_QUERY_KEY,
} from './usePosts'

export function useCreatePost() {
  const queryClient =
    useQueryClient()

  return useMutation<
    Post,
    ApiError,
    CreatePostRequest
  >({
    mutationFn: async (request) => {
      try {
        return await createPost(request)
      } catch (error) {
        throw getApiError(error)
      }
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: POSTS_QUERY_KEY,
      })
    },
  })
}