import { randomUUID } from 'expo-crypto'

import type { IdGenerator } from '@/src/application/repositories/id-generator'

export class ExpoIdGenerator implements IdGenerator {
  generate(): string {
    return randomUUID()
  }
}
