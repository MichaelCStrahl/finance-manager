import { getActiveNavigationKey } from '@/src/shared/components/app-navigation-menu/helpers/get-active-navigation-key'

describe('getActiveNavigationKey', () => {
  it('should resolve history routes', () => {
    expect(getActiveNavigationKey('/history')).toBe('history')
  })

  it('should resolve home for root and unknown paths', () => {
    expect(getActiveNavigationKey('/')).toBe('home')
    expect(getActiveNavigationKey('/index')).toBe('home')
  })
})
