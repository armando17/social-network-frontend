import type { UserProfile } from '../domain'
import { apiClient } from './client'

export async function getMyProfile(): Promise<UserProfile> {
  const { data } =
    await apiClient.get<UserProfile>(
      '/api/v1/users/me/profile',
    )

  return data
}

export async function getUserProfile(
  userId: number,
): Promise<UserProfile> {
  const { data } =
    await apiClient.get<UserProfile>(
      `/api/v1/users/${userId}/profile`,
    )

  return data
}