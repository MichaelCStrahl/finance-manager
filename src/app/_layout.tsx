import { Stack } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'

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
      <View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
        <Text>Falha ao iniciar o banco de dados.</Text>
        <Text>{error.message}</Text>
      </View>
    )
  }

  if (!dependencies) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    )
  }

  return (
    <DependenciesProvider value={dependencies}>
      <Stack />
    </DependenciesProvider>
  )
}
