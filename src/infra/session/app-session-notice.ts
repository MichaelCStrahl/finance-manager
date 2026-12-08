import type { AppSessionNotice } from '@/src/application/repositories/app-session-reloader'

let pendingNotice: AppSessionNotice | null = null

/** Stores a notice to show after app session reload remounts the tree. */
export function setAppSessionNotice(notice: AppSessionNotice): void {
  pendingNotice = notice
}

/** Reads and clears the pending session notice (if any). */
export function consumeAppSessionNotice(): AppSessionNotice | null {
  const notice = pendingNotice
  pendingNotice = null
  return notice
}
