import { useMemo } from 'react'

import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import {
  type Post,
  useLikePost,
  usePosts,
  useRealtimeLikes,
  useRemoveLike,
} from '@social-network/core'

export default function PostsScreen() {
  const {
    data: posts = [],
    isLoading,
    isError,
    error,
  } = usePosts()

  const likeMutation = useLikePost()
  const removeLikeMutation = useRemoveLike()

  const postIds = useMemo(
    () => posts.map((post) => post.id),
    [posts],
  )

  useRealtimeLikes(postIds)

  const handleLike = (post: Post) => {
    if (post.likedByCurrentUser) {
      removeLikeMutation.mutate(post.id)
      return
    }

    likeMutation.mutate(post.id)
  }

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />

        <Text style={styles.loadingText}>
          Cargando publicaciones...
        </Text>
      </View>
    )
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>
          {error?.message ??
            'No fue posible cargar las publicaciones'}
        </Text>
      </View>
    )
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) =>
        item.id.toString()
      }
      contentContainerStyle={
        styles.listContent
      }
      ListEmptyComponent={
        <Text style={styles.empty}>
          No hay publicaciones disponibles.
        </Text>
      }
      renderItem={({ item }) => {
        const isLiking =
          likeMutation.isPending &&
          likeMutation.variables === item.id

        const isRemoving =
          removeLikeMutation.isPending &&
          removeLikeMutation.variables === item.id

        const isPending =
          isLiking || isRemoving

        return (
          <View style={styles.card}>
            <Text style={styles.author}>
              @{item.author}
            </Text>

            <Text style={styles.date}>
              {new Date(
                item.createdAt,
              ).toLocaleString()}
            </Text>

            <Text style={styles.content}>
              {item.content}
            </Text>

            <View style={styles.footer}>
              <Pressable
                disabled={isPending}
                onPress={() =>
                  handleLike(item)
                }
                style={[
                  styles.likeButton,
                  item.likedByCurrentUser &&
                    styles.likeButtonActive,
                  isPending &&
                    styles.disabled,
                ]}
              >
                <Text
                  style={[
                    styles.likeText,
                    item.likedByCurrentUser &&
                      styles.likeTextActive,
                  ]}
                >
                  {isPending
                    ? 'Procesando...'
                    : item.likedByCurrentUser
                      ? '♥ Me gusta'
                      : '♡ Me gusta'}
                </Text>
              </Pressable>

              <Text style={styles.likes}>
                {item.totalLikes}{' '}
                {item.totalLikes === 1
                  ? 'like'
                  : 'likes'}
              </Text>
            </View>
          </View>
        )
      }}
    />
  )
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  loadingText: {
    marginTop: 12,
    color: '#667085',
  },

  error: {
    color: '#b42318',
    textAlign: 'center',
  },

  listContent: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#f5f6f8',
  },

  empty: {
    marginTop: 40,
    color: '#667085',
    textAlign: 'center',
  },

  card: {
    marginBottom: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e4e7ec',
    borderRadius: 14,
    backgroundColor: '#ffffff',
  },

  author: {
    fontSize: 16,
    fontWeight: '700',
    color: '#101828',
  },

  date: {
    marginTop: 4,
    marginBottom: 16,
    fontSize: 13,
    color: '#667085',
  },

  content: {
    marginBottom: 20,
    fontSize: 16,
    lineHeight: 23,
    color: '#101828',
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  likeButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: '#d0d5dd',
    borderRadius: 8,
  },

  likeButtonActive: {
    borderColor: '#fda4af',
    backgroundColor: '#fff1f2',
  },

  likeText: {
    fontWeight: '600',
    color: '#344054',
  },

  likeTextActive: {
    color: '#be123c',
  },

  likes: {
    marginLeft: 12,
    color: '#667085',
  },

  disabled: {
    opacity: 0.5,
  },
})