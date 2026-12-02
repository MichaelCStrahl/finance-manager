import { colors } from '@/src/shared/theme/colors'

export type TagChipColors = {
  backgroundColor: string
  textColor: string
}

const PRESET_BY_NORMALIZED_NAME: Record<string, TagChipColors> = {
  moradia: {
    backgroundColor: colors.tag.moradia.background,
    textColor: colors.tag.moradia.text,
  },
  alimentacao: {
    backgroundColor: colors.tag.alimentacao.background,
    textColor: colors.tag.alimentacao.text,
  },
  transporte: {
    backgroundColor: colors.tag.transporte.background,
    textColor: colors.tag.transporte.text,
  },
  saude: {
    backgroundColor: colors.tag.saude.background,
    textColor: colors.tag.saude.text,
  },
  lazer: {
    backgroundColor: colors.tag.lazer.background,
    textColor: colors.tag.lazer.text,
  },
  educacao: {
    backgroundColor: colors.tag.educacao.background,
    textColor: colors.tag.educacao.text,
  },
  outros: {
    backgroundColor: colors.tag.outros.background,
    textColor: colors.tag.outros.text,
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
