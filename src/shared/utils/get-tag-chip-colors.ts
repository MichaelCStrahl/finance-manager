import { colors } from '@/src/shared/theme/colors'

export type TagChipColors = {
  backgroundColor: string
  textColor: string
}

/** Maps normalized pt-BR seed names to English theme tokens. */
const PRESET_BY_NORMALIZED_NAME: Record<string, TagChipColors> = {
  moradia: {
    backgroundColor: colors.tag.housing.background,
    textColor: colors.tag.housing.text,
  },
  alimentacao: {
    backgroundColor: colors.tag.food.background,
    textColor: colors.tag.food.text,
  },
  transporte: {
    backgroundColor: colors.tag.transport.background,
    textColor: colors.tag.transport.text,
  },
  saude: {
    backgroundColor: colors.tag.health.background,
    textColor: colors.tag.health.text,
  },
  lazer: {
    backgroundColor: colors.tag.leisure.background,
    textColor: colors.tag.leisure.text,
  },
  educacao: {
    backgroundColor: colors.tag.education.background,
    textColor: colors.tag.education.text,
  },
  outros: {
    backgroundColor: colors.tag.other.background,
    textColor: colors.tag.other.text,
  },
}

const FALLBACK_PALETTE: TagChipColors[] = [
  {
    backgroundColor: colors.tag.fallbackA.background,
    textColor: colors.tag.fallbackA.text,
  },
  {
    backgroundColor: colors.tag.fallbackB.background,
    textColor: colors.tag.fallbackB.text,
  },
  {
    backgroundColor: colors.tag.fallbackC.background,
    textColor: colors.tag.fallbackC.text,
  },
]

function normalizeTagName(tagName: string): string {
  return tagName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
}

function hashTagName(tagName: string): number {
  let hash = 0

  for (const character of tagName) {
    hash = (hash * 31 + character.charCodeAt(0)) % 2147483647
  }

  return hash
}

/**
 * Picks a soft chip palette for a tag name.
 * System seeds map to fixed colors; custom tags use a stable fallback.
 */
export function getTagChipColors(tagName: string): TagChipColors {
  const normalizedName = normalizeTagName(tagName)
  const preset = PRESET_BY_NORMALIZED_NAME[normalizedName]

  if (preset != null) {
    return preset
  }

  const paletteIndex = hashTagName(normalizedName) % FALLBACK_PALETTE.length
  return FALLBACK_PALETTE[paletteIndex]
}
