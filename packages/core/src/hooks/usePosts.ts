import { useQuery } from '@tanstack/react-query'

import {
  getApiError,
  getPosts,
} from '../api'

import type {
  ApiError,
  Post,
} from '../domain'

export const POSTS_QUERY_KEY = [
  'posts',
] as const

export function usePosts() {
  return useQuery<
    Post[],
    ApiError
  >({
    queryKey: POSTS_QUERY_KEY,

    queryFn: async () => {
      try {
        return await getPosts()
      } catch (error) {
        throw getApiError(error)
      }
    },
  })
}