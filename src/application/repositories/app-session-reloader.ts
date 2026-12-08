export type AppSessionNotice = {
  kind: 'success' | 'error'
  title: string
  message: string
}

export type AppSessionReloadOptions = {
  notice?: AppSessionNotice
}

/**
 * Reloads DB bootstrap + DI after a destructive restore/import.
 * Implemented at the app boot boundary (root layout).
 */
export interface AppSessionReloader {
  reload(options?: AppSessionReloadOptions): Promise<void>
}
