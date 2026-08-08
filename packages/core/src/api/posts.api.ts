import type {
  CreatePostRequest,
  LikeResponse,
  Post,
  UpdatePostRequest,
} from '../domain'

import { apiClient } from './client'

export async function getPosts(): Promise<Post[]> {
  const response =
    await apiClient.get<Post[]>(
      '/api/v1/posts',
    )

  return response.data
}

export async function getPostById(
  postId: number,
): Promise<Post> {
  const response =
    await apiClient.get<Post>(
      `/api/v1/posts/${postId}`,
    )

  return response.data
}

export async function createPost(
  request: CreatePostRequest,
): Promise<Post> {
  const response =
    await apiClient.post<Post>(
      '/api/v1/posts',
      request,
    )

  return response.data
}

export async function updatePost(
  postId: number,
  request: UpdatePostRequest,
): Promise<Post> {
  const response =
    await apiClient.put<Post>(
      `/api/v1/posts/${postId}`,
      request,
    )

  return response.data
}

export async function deletePost(
  postId: number,
): Promise<void> {
  await apiClient.delete(
    `/api/v1/posts/${postId}`,
  )
}

export async function likePost(
  postId: number,
): Promise<LikeResponse> {
  const response =
    await apiClient.post<LikeResponse>(
      `/api/v1/posts/${postId}/likes`,
    )

  return response.data
}

export async function removeLike(
  postId: number,
): Promise<LikeResponse> {
  const response =
    await apiClient.delete<LikeResponse>(
      `/api/v1/posts/${postId}/likes`,
    )

  return response.data
}

export async function getPostLikeCount(
  postId: number,
): Promise<number> {
  const response =
    await apiClient.get<number>(
      `/api/v1/posts/${postId}/likes/count`,
    )

  return response.data
}