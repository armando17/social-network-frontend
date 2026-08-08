import { useMutation } from '@tanstack/react-query'

import { login } from '../api'
import { getApiError } from '../api'
import { useAuthStore } from '../store'

import type {
  ApiError,
  LoginRequest,
  LoginResponse,
} from '../domain'

export function useLogin() {
  const setSession =
    useAuthStore((state) => state.setSession)

  return useMutation<
    LoginResponse,
    ApiError,
    LoginRequest
  >({
    mutationFn: async (request) => {
      try {
        return await login(request)
      } catch (error) {
        throw getApiError(error)
      }
    },

    onSuccess: (response) => {
      setSession({
        userId: response.userId,
        email: response.email,
        role: response.role,
        token: response.token,
        tokenType: response.tokenType,
      })
    },
  })
}