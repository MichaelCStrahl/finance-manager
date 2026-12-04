import type { HomeEntry } from '@/src/presentation/home/home.types'
import { toHomeEntryItemPresentation } from '@/src/presentation/home/helpers/to-home-entry-item-presentation'
import { HomeEntryItemView } from '@/src/presentation/home/components/home-entry-item/home-entry-item.view'

type HomeEntryItemProps = {
  entry: HomeEntry
  yearMonth: string
  onPress: (entry: HomeEntry) => void
}

export function HomeEntryItem({
  entry,
  yearMonth,
  onPress,
}: HomeEntryItemProps) {
  const presentation = toHomeEntryItemPresentation(entry, yearMonth)

  return (
    <HomeEntryItemView
      presentation={presentation}
      onPress={() => {
        onPress(entry)
      }}
    />
  )
}
