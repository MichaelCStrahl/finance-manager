/**
 * Reloads DB bootstrap + DI after a destructive restore/import.
 * Implemented at the app boot boundary (root layout).
 */
export interface AppSessionReloader {
  reload(): Promise<void>
}
