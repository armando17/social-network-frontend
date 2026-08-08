import { useState } from 'react'

import {
  useCreatePost,
} from '@social-network/core'

export default function CreatePostForm() {
  const [content, setContent] =
    useState('')

  const createPostMutation =
    useCreatePost()

  const handleCreatePost = async () => {
    const trimmedContent =
      content.trim()

    if (!trimmedContent) {
      return
    }

    try {
      await createPostMutation.mutateAsync({
        content: trimmedContent,
      })

      setContent('')
    } catch {
      // El error queda disponible
      // en createPostMutation.error
    }
  }

  return (
    <section>
      <h2>Crear publicación</h2>

      <textarea
        value={content}
        maxLength={500}
        placeholder="¿Qué estás pensando?"
        onChange={(event) =>
          setContent(event.target.value)
        }
      />

      <div>
        <small>
          {content.length}/500
        </small>

        <button
          type="button"
          onClick={handleCreatePost}
          disabled={
            createPostMutation.isPending ||
            !content.trim()
          }
        >
          {createPostMutation.isPending
            ? 'Publicando...'
            : 'Publicar'}
        </button>
      </div>

      {createPostMutation.isError && (
        <p>
          {createPostMutation.error?.message ??
            'No fue posible crear la publicación'}
        </p>
      )}

      {createPostMutation.isSuccess && (
        <p>
          Publicación creada correctamente.
        </p>
      )}
    </section>
  )
}