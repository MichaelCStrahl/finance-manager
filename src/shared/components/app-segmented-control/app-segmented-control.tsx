import { Text, TouchableOpacity, View } from 'react-native'

import { appSegmentedControlStyles } from '@/src/shared/components/app-segmented-control/app-segmented-control.styles'

export type AppSegmentedOption<T extends string> = {
  value: T
  label: string
}

export type AppSegmentedControlProps<T extends string> = {
  options: AppSegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Visual tone for the selected option (income green / expense red). */
  selectedTone?: 'income' | 'expense'
}

export function AppSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  selectedTone = 'income',
}: AppSegmentedControlProps<T>) {
  return (
    <View
      style={appSegmentedControlStyles.container}
      accessibilityRole="tablist"
    >
      {options.map((option) => {
        const selected = option.value === value

        return (
          <TouchableOpacity
            key={option.value}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            activeOpacity={0.85}
            style={[
              appSegmentedControlStyles.option,
              selected &&
                (selectedTone === 'expense'
                  ? appSegmentedControlStyles.optionSelectedExpense
                  : appSegmentedControlStyles.optionSelected),
            ]}
            onPress={() => onChange(option.value)}
          >
            <Text
              style={[
                appSegmentedControlStyles.label,
                selected && appSegmentedControlStyles.labelSelected,
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        )
      })}
    </View>
  )
}
