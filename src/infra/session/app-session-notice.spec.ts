import {
  consumeAppSessionNotice,
  setAppSessionNotice,
} from '@/src/infra/session/app-session-notice'

describe('appSessionNotice', () => {
  it('stores and consumes a notice once', () => {
    setAppSessionNotice({
      kind: 'success',
      title: 'Ok',
      message: 'Done.',
    })

    expect(consumeAppSessionNotice()).toEqual({
      kind: 'success',
      title: 'Ok',
      message: 'Done.',
    })
    expect(consumeAppSessionNotice()).toBeNull()
  })
})
