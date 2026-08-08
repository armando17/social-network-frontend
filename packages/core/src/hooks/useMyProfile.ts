import { useQuery } from '@tanstack/react-query'

import {
  getApiError,
  getMyProfile,
} from '../api'

import type {
  ApiError,
  UserProfile,
} from '../domain'

export const MY_PROFILE_QUERY_KEY = [
  'my-profile',
] as const

export function useMyProfile() {
  return useQuery<
    UserProfile,
    ApiError
  >({
    queryKey: MY_PROFILE_QUERY_KEY,

    queryFn: async () => {
      try {
        return await getMyProfile()
      } catch (error) {
        throw getApiError(error)
      }
    },
  })
}