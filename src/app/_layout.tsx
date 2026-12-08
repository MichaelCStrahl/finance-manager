import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useCallback, useEffect, useRef, useState } from 'react'
import { StyleSheet } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { KeyboardProvider } from 'react-native-keyboard-controller'

import type { AppSessionNotice } from '@/src/application/repositories/app-session-reloader'
import { colors } from '@/src/shared/theme/colors'
import { AppBootError } from '@/src/shared/components/app-boot-error/app-boot-error'
import { AppBootLoading } from '@/src/shared/components/app-boot-loading/app-boot-loading'
import { AppConfirmDialog } from '@/src/shared/components/app-confirm-dialog/app-confirm-dialog'

import {
  createDependencies,
  DependenciesProvider,
  type AppDependencies,
} from '@/src/infra/dependencies'
import { bootstrapDatabase } from '@/src/infra/database'
import {
  consumeAppSessionNotice,
  setAppSessionNotice,
} from '@/src/infra/session/app-session-notice'

export default function RootLayout() {
  const [dependencies, setDependencies] = useState<AppDependencies | null>(
    null,
  )
  const [error, setError] = useState<Error | null>(null)
  const [sessionNotice, setSessionNotice] = useState<AppSessionNotice | null>(
    null,
  )
  const bootRequestIdRef = useRef(0)
  const reloadAppSessionRef = useRef<
    (options?: { notice?: AppSessionNotice }) => Promise<void>
  >(async () => {})

  const reloadAppSession = useCallback(
    async (options?: { notice?: AppSessionNotice }) => {
      if (options?.notice != null) {
        setAppSessionNotice(options.notice)
      }

      const requestId = bootRequestIdRef.current + 1
      bootRequestIdRef.current = requestId

      setDependencies(null)
      setError(null)

      try {
        const db = await bootstrapDatabase()

        if (bootRequestIdRef.current !== requestId) {
          return
        }

        setDependencies(
          createDependencies(db, {
            appSessionReloader: {
              reload: (reloadOptions) =>
                reloadAppSessionRef.current(reloadOptions),
            },
          }),
        )

        const notice = consumeAppSessionNotice()

        if (notice != null) {
          setSessionNotice(notice)
        }
      } catch (bootError) {
        if (bootRequestIdRef.current !== requestId) {
          return
        }

        setError(
          bootError instanceof Error
            ? bootError
            : new Error(String(bootError)),
        )
      }
    },
    [],
  )

  useEffect(() => {
    reloadAppSessionRef.current = reloadAppSession
  }, [reloadAppSession])

  useEffect(() => {
    void reloadAppSession()

    return () => {
      bootRequestIdRef.current += 1
    }
  }, [reloadAppSession])

  if (error) {
    return (
      <>
        <StatusBar style="light" />
        <AppBootError message={error.message} />
      </>
    )
  }

  if (!dependencies) {
    return (
      <>
        <StatusBar style="light" />
        <AppBootLoading />
      </>
    )
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <StatusBar style="light" />
      <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
        <DependenciesProvider value={dependencies}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: styles.stackContent,
            }}
          />
          <AppConfirmDialog
            visible={sessionNotice != null}
            title={sessionNotice?.title ?? ''}
            message={sessionNotice?.message ?? ''}
            confirmLabel="OK"
            confirmDestructive={sessionNotice?.kind === 'error'}
            onConfirm={() => setSessionNotice(null)}
            onCancel={() => setSessionNotice(null)}
          />
        </DependenciesProvider>
      </KeyboardProvider>
    </GestureHandlerRootView>
  )
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.header,
  },
  stackContent: {
    backgroundColor: colors.bg,
  },
})
