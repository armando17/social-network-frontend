import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native'
import { StatusBar } from 'expo-status-bar'

import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

import AppNavigator from './src/navigation/AppNavigator'
import { configureCore } from './src/config/core'
import { restoreMobileSession } from './src/config/session'

configureCore()

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

export default function App() {
  const [isReady, setIsReady] =
    useState(false)

  useEffect(() => {
    restoreMobileSession()
      .finally(() => {
        setIsReady(true)
      })
  }, [])

  if (!isReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
        <StatusBar style="auto" />
      </View>
    )
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AppNavigator />

      <StatusBar style="auto" />
    </QueryClientProvider>
  )
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
})