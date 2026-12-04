export function getActiveNavigationKey(pathname: string): string {
  if (pathname === '/history' || pathname.startsWith('/history/')) {
    return 'history'
  }

  return 'home'
}
