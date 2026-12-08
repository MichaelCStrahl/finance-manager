import type { IdGenerator } from '@/src/application/repositories/id-generator'

export class FixedIdGenerator implements IdGenerator {
  constructor(private readonly nextId = 'test-backup-id') {}

  generate(): string {
    return this.nextId
  }
}
