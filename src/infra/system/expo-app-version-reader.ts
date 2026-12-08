import Constants from 'expo-constants'

import type { AppVersionReader } from '@/src/application/repositories/app-version-reader'

export class ExpoAppVersionReader implements AppVersionReader {
  read(): string {
    return Constants.expoConfig?.version ?? '0.0.0'
  }
}
