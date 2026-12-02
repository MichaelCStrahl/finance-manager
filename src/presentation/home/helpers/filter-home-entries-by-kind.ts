import type { HomeEntry, HomeEntryKind } from '@/src/presentation/home/home.types'

export type HomeEntryKindFilter = 'all' | HomeEntryKind

export function filterHomeEntriesByKind(
  entries: HomeEntry[],
  kindFilter: HomeEntryKindFilter,
): HomeEntry[] {
  if (kindFilter === 'all') {
    return entries
  }

  return entries.filter((entry) => entry.kind === kindFilter)
}
