export interface LikeResponse {
  postId: number
  userId: number
  totalLikes: number
  message: string
}

export interface LikeEvent {
  publicacionId: number
  usuarioId: number
  totalLikes: number
  liked: boolean
}