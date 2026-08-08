import { useState } from 'react'

import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'

import {
  useLogin,
} from '@social-network/core'

import {
  saveMobileSession,
} from '../config/session'

export default function LoginScreen() {
  const [email, setEmail] =
    useState('')

  const [password, setPassword] =
    useState('')

  const loginMutation =
    useLogin()

  const handleLogin = async () => {
    if (
      !email.trim() ||
      !password.trim()
    ) {
      return
    }

    try {
      const session =
        await loginMutation.mutateAsync({
          email: email.trim(),
          password,
        })

      await saveMobileSession(
        session,
      )
    } catch {
      // El error está disponible
      // en loginMutation.error
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >
      <View style={styles.card}>
        <Text style={styles.title}>
          Iniciar sesión
        </Text>

        <Text style={styles.subtitle}>
          Ingresa tus credenciales para continuar.
        </Text>

        <View style={styles.field}>
          <Text style={styles.label}>
            Correo electrónico
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="correo@ejemplo.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>
            Contraseña
          </Text>

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
            autoCapitalize="none"
            style={styles.input}
          />
        </View>

        {loginMutation.isError && (
          <Text style={styles.error}>
            {loginMutation.error?.message ??
              'No fue posible iniciar sesión'}
          </Text>
        )}

        <Pressable
          disabled={
            loginMutation.isPending ||
            !email.trim() ||
            !password.trim()
          }
          onPress={handleLogin}
          style={({ pressed }) => [
            styles.button,
            pressed &&
              styles.buttonPressed,
            (
              loginMutation.isPending ||
              !email.trim() ||
              !password.trim()
            ) &&
              styles.buttonDisabled,
          ]}
        >
          <Text style={styles.buttonText}>
            {loginMutation.isPending
              ? 'Ingresando...'
              : 'Ingresar'}
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  )
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      padding: 24,
      backgroundColor: '#f5f6f8',
    },

    card: {
      padding: 24,
      borderRadius: 16,
      backgroundColor: '#ffffff',
    },

    title: {
      marginBottom: 8,
      fontSize: 28,
      fontWeight: '700',
      color: '#101828',
    },

    subtitle: {
      marginBottom: 24,
      fontSize: 15,
      lineHeight: 22,
      color: '#667085',
    },

    field: {
      marginBottom: 18,
    },

    label: {
      marginBottom: 8,
      fontSize: 14,
      fontWeight: '600',
      color: '#344054',
    },

    input: {
      paddingHorizontal: 12,
      paddingVertical: 12,
      borderWidth: 1,
      borderColor: '#d0d5dd',
      borderRadius: 8,
      backgroundColor: '#ffffff',
      fontSize: 16,
    },

    error: {
      marginBottom: 16,
      color: '#b42318',
    },

    button: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 13,
      borderRadius: 8,
      backgroundColor: '#101828',
    },

    buttonPressed: {
      opacity: 0.85,
    },

    buttonDisabled: {
      opacity: 0.5,
    },

    buttonText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#ffffff',
    },
  })