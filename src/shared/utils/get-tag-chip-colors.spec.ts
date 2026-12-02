import { getTagChipColors } from '@/src/shared/utils/get-tag-chip-colors'
import { colors } from '@/src/shared/theme/colors'

describe('getTagChipColors', () => {
  it('returns the preset palette for system tag names', () => {
    expect(getTagChipColors('Moradia')).toEqual({
      backgroundColor: colors.tag.moradia.background,
      textColor: colors.tag.moradia.text,
    })
    expect(getTagChipColors('Alimentação')).toEqual({
      backgroundColor: colors.tag.alimentacao.background,
      textColor: colors.tag.alimentacao.text,
    })
  })

  it('returns a stable fallback for unknown tag names', () => {
    const first = getTagChipColors('Viagem')
    const second = getTagChipColors('Viagem')

    expect(first).toEqual(second)
    expect([
      colors.tag.fallbackA.background,
      colors.tag.fallbackB.background,
      colors.tag.fallbackC.background,
    ]).toContain(first.backgroundColor)
  })
})
