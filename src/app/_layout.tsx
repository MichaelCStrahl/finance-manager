import { Stack } from 'expo-router'
import { useEffect, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'

import { bootstrapDatabase } from '@/src/infra/database'

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false

    async function boot() {
      try {
        await bootstrapDatabase()

        if (!cancelled) {
          setIsReady(true)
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

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    )
  }

  return <Stack />
}
