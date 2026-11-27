import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { KeyboardProvider } from 'react-native-keyboard-controller'

import { colors } from '@/src/shared/theme/colors'

import {
  createDependencies,
  DependenciesProvider,
  type AppDependencies,
} from '@/src/infra/dependencies'
import { bootstrapDatabase } from '@/src/infra/database'

export default function RootLayout() {
  const [dependencies, setDependencies] = useState<AppDependencies | null>(
    null,
  )
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    async function boot() {
      try {
        const db = await bootstrapDatabase()
        const nextDependencies = createDependencies(db)

        if (!cancelled) {
          setDependencies(nextDependencies)
        }
      } catch (bootError) {
        if (!cancelled) {
          setError(
            bootError instanceof Error
              ? bootError
              : new Error(String(bootError)),
          )
        }
      }
    }

    void boot()

    return () => {
      cancelled = true
    }
  }, [])

  if (error) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          padding: 24,
          backgroundColor: colors.bg,
        }}
      >
        <StatusBar style="light" />
        <Text style={{ color: colors.text.primary }}>
          Falha ao iniciar o banco de dados.
        </Text>
        <Text style={{ color: colors.text.secondary }}>{error.message}</Text>
      </View>
    )
  }

  if (!dependencies) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.header,
        }}
      >
        <StatusBar style="light" />
        <ActivityIndicator color={colors.income} />
      </View>
    )
  }

  return (
    <GestureHandlerRootView
      style={{ flex: 1, backgroundColor: colors.header }}
    >
      <StatusBar style="light" />
      <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
        <DependenciesProvider value={dependencies}>
          <Stack
            screenOptions={{
              contentStyle: { backgroundColor: colors.bg },
            }}
          />
        </DependenciesProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  )
}
