import Constants from 'expo-constants'

/** Reads the Expo app version for backup metadata. */
export function getAppVersion(): string {
  return Constants.expoConfig?.version ?? '0.0.0'
}
