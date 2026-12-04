export type AppSegmentedOption<T extends string> = {
  value: T
  label: string
}

export type AppSegmentedControlViewModelParams<T extends string> = {
  options: AppSegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  selectedTone?: 'income' | 'expense'
}

export type AppSegmentedItem<T extends string> = AppSegmentedOption<T> & {
  selected: boolean
}

export type AppSegmentedControlViewModel<T extends string> = {
  selectedTone: 'income' | 'expense'
  onChange: (value: T) => void
  items: AppSegmentedItem<T>[]
}

export const useAppSegmentedControlViewModel = <T extends string>({
  options,
  value,
  onChange,
  selectedTone = 'income',
}: AppSegmentedControlViewModelParams<T>): AppSegmentedControlViewModel<T> => {
  return {
    selectedTone,
    onChange,
    items: options.map((option) => ({
      ...option,
      selected: option.value === value,
    })),
  }
}
