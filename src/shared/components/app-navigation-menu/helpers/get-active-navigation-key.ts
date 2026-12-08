export function getActiveNavigationKey(pathname: string): string {
  if (pathname === '/history' || pathname.startsWith('/history/')) {
    return 'history'
  }

  if (pathname === '/backup' || pathname.startsWith('/backup/')) {
    return 'backup'
  }

  return 'home'
}
