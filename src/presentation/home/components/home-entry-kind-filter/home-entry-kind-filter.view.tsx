import { FC } from 'react'
import { Pressable, Text } from 'react-native'
import { X } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import type { HomeEntryKindFilter } from '@/src/presentation/home/helpers/filter-home-entries-by-kind'
import { homeEntryKindFilterStyles } from '@/src/presentation/home/components/home-entry-kind-filter/home-entry-kind-filter.styles'

type HomeEntryKindFilterViewProps = {
  kindFilter: HomeEntryKindFilter
  onClearKindFilter: () => void
}

export const HomeEntryKindFilterView: FC<HomeEntryKindFilterViewProps> = ({
  kindFilter,
  onClearKindFilter,
}) => {
  if (kindFilter === 'all') {
    return null
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Limpar filtros"
      onPress={onClearKindFilter}
      style={({ pressed }) => [
        homeEntryKindFilterStyles.button,
        pressed && homeEntryKindFilterStyles.pressed,
      ]}
    >
      <X size={14} color={colors.text.primary} />
      <Text style={homeEntryKindFilterStyles.label}>Limpar filtros</Text>
    </Pressable>
  )
}
