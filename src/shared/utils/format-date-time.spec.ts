import { formatDateTime } from '@/src/shared/utils/format-date-time'

describe('formatDateTime', () => {
  it('should format ISO datetime for display', () => {
    expect(formatDateTime('2026-12-07T14:32:00.000Z')).toMatch(
      /^\d{2}\/\d{2}\/2026 \d{2}:\d{2}$/,
    )
  })
})
