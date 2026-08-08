export interface Post {
  id: number
  userId: number
  author: string
  content: string
  createdAt: string
  totalLikes: number
  likedByCurrentUser: boolean
}

export interface CreatePostRequest {
  content: string
}

export interface UpdatePostRequest {
  content: string
}