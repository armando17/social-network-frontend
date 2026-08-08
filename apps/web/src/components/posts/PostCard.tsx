import type { Post } from '@social-network/core'

import {
  useLikePost,
  useRemoveLike,
} from '@social-network/core'

interface PostCardProps {
  post: Post
}

export default function PostCard({
  post,
}: PostCardProps) {
  const likeMutation =
    useLikePost()

  const removeLikeMutation =
    useRemoveLike()

  const isLiking =
    likeMutation.isPending &&
    likeMutation.variables === post.id

  const isRemovingLike =
    removeLikeMutation.isPending &&
    removeLikeMutation.variables === post.id

  const isPending =
    isLiking || isRemovingLike

  const handleLike = () => {
    if (post.likedByCurrentUser) {
      removeLikeMutation.mutate(
        post.id,
      )

      return
    }

    likeMutation.mutate(
      post.id,
    )
  }

  const error =
    likeMutation.error ??
    removeLikeMutation.error

  return (
    <article className="post-card">
      <header className="post-card__header">
        <div>
          <strong className="post-card__author">
            @{post.author}
          </strong>

          <small className="post-card__date">
            {new Date(
              post.createdAt,
            ).toLocaleString()}
          </small>
        </div>
      </header>

      <p className="post-card__content">
        {post.content}
      </p>

      <footer className="post-card__footer">
        <button
          type="button"
          className={
            post.likedByCurrentUser
              ? 'post-card__like-button post-card__like-button--active'
              : 'post-card__like-button'
          }
          disabled={isPending}
          onClick={handleLike}
        >
          {isPending
            ? 'Procesando...'
            : post.likedByCurrentUser
              ? '♥ Me gusta'
              : '♡ Me gusta'}
        </button>

        <span className="post-card__likes">
          {post.totalLikes}{' '}
          {post.totalLikes === 1
            ? 'like'
            : 'likes'}
        </span>
      </footer>

      {error && (
        <p className="error-message">
          {error.message ??
            'No fue posible actualizar el like'}
        </p>
      )}
    </article>
  )
}