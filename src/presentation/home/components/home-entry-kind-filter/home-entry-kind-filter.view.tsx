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

function getFilterLabel(kindFilter: HomeEntryKindFilter): string {
  if (kindFilter === 'income') {
    return 'Limpar filtro · Entradas'
  }

  if (kindFilter === 'expense') {
    return 'Limpar filtro · Saídas'
  }

  return 'Limpar filtro'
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
      accessibilityLabel="Limpar filtro da lista"
      onPress={onClearKindFilter}
      style={({ pressed }) => [
        homeEntryKindFilterStyles.button,
        pressed && homeEntryKindFilterStyles.pressed,
      ]}
    >
      <X size={14} color={colors.text.primary} />
      <Text style={homeEntryKindFilterStyles.label}>
        {getFilterLabel(kindFilter)}
      </Text>
    </Pressable>
  )
}
