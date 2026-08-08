import { useMemo } from 'react'

import {
  usePosts,
  useRealtimeLikes,
} from '@social-network/core'

import CreatePostForm from '../components/posts/CreatePostForm'
import PostCard from '../components/posts/PostCard'

export default function PostsPage() {
  const {
    data: posts = [],
    isLoading,
    isError,
    error,
  } = usePosts()

  const postIds = useMemo(
    () => posts.map((post) => post.id),
    [posts],
  )

  useRealtimeLikes(postIds)

  if (isLoading) {
    return (
      <main className="page-container">
        <p>Cargando publicaciones...</p>
      </main>
    )
  }

  if (isError) {
    return (
      <main className="page-container">
        <p className="error-message">
          {error?.message ??
            'No fue posible cargar las publicaciones'}
        </p>
      </main>
    )
  }

  return (
    <main className="page-container">
      <div className="feed-container">
        <h1>Publicaciones</h1>

        <CreatePostForm />

        {posts.length === 0 ? (
          <p>
            No hay publicaciones disponibles.
          </p>
        ) : (
          <section className="posts-list">
            {posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
              />
            ))}
          </section>
        )}
      </div>
    </main>
  )
}