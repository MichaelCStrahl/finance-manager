import { FC } from 'react'
import { Pressable, Text, View } from 'react-native'
import { SlidersHorizontal, X } from 'lucide-react-native'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import { colors } from '@/src/shared/theme/colors'

import { historyFiltersStyles } from '@/src/presentation/history/components/history-filters/history-filters.styles'

type HistoryFiltersViewProps = {
  searchQuery: string
  advancedFilterCount: number
  showClearButton: boolean
  onChangeSearchQuery: (value: string) => void
  onOpenAdvancedFilters: () => void
  onClearFilters: () => void
}

export const HistoryFiltersView: FC<HistoryFiltersViewProps> = ({
  searchQuery,
  advancedFilterCount,
  showClearButton,
  onChangeSearchQuery,
  onOpenAdvancedFilters,
  onClearFilters,
}) => {
  const hasAdvancedFilters = advancedFilterCount > 0

  return (
    <View style={historyFiltersStyles.root}>
      <View style={historyFiltersStyles.searchRow}>
        <View style={historyFiltersStyles.searchField}>
          <AppInput
            placeholder="Buscar por nome ou comentário"
            value={searchQuery}
            onChangeText={onChangeSearchQuery}
            autoCorrect={false}
            autoCapitalize="none"
            clearButtonMode="while-editing"
            accessibilityLabel="Buscar lançamentos"
          />
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Filtros avançados"
          onPress={onOpenAdvancedFilters}
          style={({ pressed }) => [
            historyFiltersStyles.filterButton,
            hasAdvancedFilters && historyFiltersStyles.filterButtonActive,
            pressed && historyFiltersStyles.filterButtonPressed,
          ]}
        >
          <SlidersHorizontal size={18} color={colors.text.primary} />
          {hasAdvancedFilters && (
            <Text style={historyFiltersStyles.filterCount}>
              {advancedFilterCount}
            </Text>
          )}
        </Pressable>
      </View>

      {showClearButton && (
        <View style={historyFiltersStyles.chipsRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Limpar todos os filtros"
            onPress={onClearFilters}
            style={({ pressed }) => [
              historyFiltersStyles.clearButton,
              pressed && historyFiltersStyles.clearButtonPressed,
            ]}
          >
            <X size={14} color={colors.text.primary} />
            <Text style={historyFiltersStyles.clearLabel}>Limpar filtros</Text>
          </Pressable>
        </View>
      )}
    </View>
  )
}
