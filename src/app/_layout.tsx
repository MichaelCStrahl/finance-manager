import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { KeyboardProvider } from 'react-native-keyboard-controller'

import { colors } from '@/src/shared/theme/colors'
import { rootLayoutStyles } from '@/src/app/root-layout.styles'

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
      <View style={rootLayoutStyles.errorScreen}>
        <StatusBar style="light" />
        <Text style={rootLayoutStyles.errorTitle}>
          Falha ao iniciar o banco de dados.
        </Text>
        <Text style={rootLayoutStyles.errorMessage}>{error.message}</Text>
      </View>
    )
  }

  if (!dependencies) {
    return (
      <View style={rootLayoutStyles.loadingScreen}>
        <StatusBar style="light" />
        <ActivityIndicator color={colors.income} />
      </View>
    )
  }

  return (
    <GestureHandlerRootView style={rootLayoutStyles.root}>
      <StatusBar style="light" />
      <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
        <DependenciesProvider value={dependencies}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: rootLayoutStyles.stackContent,
            }}
          />
        </DependenciesProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  )
}
