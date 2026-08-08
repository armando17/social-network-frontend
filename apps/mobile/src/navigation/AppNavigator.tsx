import {
  NavigationContainer,
} from '@react-navigation/native'

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack'

import {
  Pressable,
  Text,
  View,
} from 'react-native'

import {
  disconnectRealtime,
  useAuthStore,
} from '@social-network/core'

import LoginScreen from '../screens/LoginScreen'
import PostsScreen from '../screens/PostsScreen'

import {
  clearMobileSession,
} from '../config/session'

export type RootStackParamList = {
  Login: undefined
  Posts: undefined
}

const Stack =
  createNativeStackNavigator<RootStackParamList>()

export default function AppNavigator() {
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  )

  const session = useAuthStore(
    (state) => state.session,
  )

  const handleLogout = async () => {
    try {
      await disconnectRealtime()

      await clearMobileSession()
    } catch (error) {
      console.error(
        'Error cerrando sesión:',
        error,
      )
    }
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isAuthenticated ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{
              title: 'Iniciar sesión',
            }}
          />
        ) : (
          <Stack.Screen
            name="Posts"
            component={PostsScreen}
            options={{
              title: 'Publicaciones',

              headerRight: () => (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <Text
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{
                      fontSize: 13,
                      color: '#667085',
                      maxWidth: 130,
                    }}
                  >
                    {session?.email}
                  </Text>

                  <Pressable
                    onPress={handleLogout}
                    hitSlop={10}
                  >
                    <Text
                      style={{
                        fontSize: 15,
                        fontWeight: '600',
                        color: '#101828',
                      }}
                    >
                      Salir
                    </Text>
                  </Pressable>
                </View>
              ),
            }}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}