import type { AppVersionReader } from '@/src/application/repositories/app-version-reader'

export class FixedAppVersionReader implements AppVersionReader {
  constructor(private readonly version = '1.1.0') {}

  read(): string {
    return this.version
  }
}
