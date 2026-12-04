import { Text, TouchableOpacity, View } from 'react-native'

import { appSegmentedControlStyles } from '@/src/shared/components/app-segmented-control/app-segmented-control.styles'
import type { AppSegmentedControlViewModel } from '@/src/shared/components/app-segmented-control/use-app-segmented-control.viewModel'

export function AppSegmentedControlView<T extends string>({
  items,
  selectedTone,
  onChange,
}: AppSegmentedControlViewModel<T>) {
  return (
    <View
      style={appSegmentedControlStyles.container}
      accessibilityRole="tablist"
    >
      {items.map((item) => (
        <TouchableOpacity
          key={item.value}
          accessibilityRole="tab"
          accessibilityState={{ selected: item.selected }}
          activeOpacity={0.85}
          style={[
            appSegmentedControlStyles.option,
            item.selected &&
              selectedTone === 'expense' &&
              appSegmentedControlStyles.optionSelectedExpense,
            item.selected &&
              selectedTone !== 'expense' &&
              appSegmentedControlStyles.optionSelected,
          ]}
          onPress={() => onChange(item.value)}
        >
          <Text
            style={[
              appSegmentedControlStyles.label,
              item.selected && appSegmentedControlStyles.labelSelected,
            ]}
          >
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  )
}
