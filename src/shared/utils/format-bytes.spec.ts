import { formatBytes } from '@/src/shared/utils/format-bytes'

describe('formatBytes', () => {
  it('formats bytes under 1 KB', () => {
    expect(formatBytes(512)).toBe('512 B')
  })

  it('formats kibibytes with comma decimal', () => {
    expect(formatBytes(1536)).toBe('1,5 KB')
  })
})
