import type {
  LoginRequest,
  LoginResponse,
} from '../domain'

import { apiClient } from './client'

export async function login(
  request: LoginRequest,
): Promise<LoginResponse> {
  const response =
    await apiClient.post<LoginResponse>(
      '/api/v1/public/auth/login',
      request,
    )

  return response.data
}