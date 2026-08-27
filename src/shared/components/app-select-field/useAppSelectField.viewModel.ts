import { useState } from 'react'

import { getModalTitle } from '@/src/shared/components/app-select-field/helpers/get-modal-title'
import { getSelectedLabel } from '@/src/shared/components/app-select-field/helpers/get-selected-label'
import { getSelectedValues } from '@/src/shared/components/app-select-field/helpers/get-selected-values'
import { toggleSelectedValue } from '@/src/shared/components/app-select-field/helpers/toggle-selected-value'

import type {
  AppSelectFieldViewModel,
  AppSelectFieldViewModelParams,
} from '@/src/shared/components/app-select-field/app-select-field.types'

export type {
  AppSelectFieldViewModel,
  AppSelectFieldViewModelParams,
  AppSelectOption,
  AppSelectOptionItem,
} from '@/src/shared/components/app-select-field/app-select-field.types'

export const useAppSelectFieldViewModel = <T extends string = string>(
  params: AppSelectFieldViewModelParams<T>,
): AppSelectFieldViewModel<T> => {
  const {
    label,
    placeholder = 'Selecionar',
    options,
    error,
    disabled = false,
    title,
  } = params
  const [isOpen, setIsOpen] = useState(false)
  const isMultiple = params.multiple === true
  const selectedValues = getSelectedValues(params)
  const selectedLabels = options
    .filter((option) => selectedValues.includes(option.value))
    .map((option) => option.label)

  const onOpen = () => {
    if (disabled) {
      return
    }

    setIsOpen(true)
  }

  const onClose = () => {
    setIsOpen(false)
  }

  const onSelect = (nextValue: T) => {
    if (params.multiple === true) {
      const nextValues = toggleSelectedValue(params.value, nextValue)
      params.onChange(nextValues)
      return
    }

    params.onChange(nextValue)
    setIsOpen(false)
  }

  return {
    label,
    placeholder,
    error,
    disabled,
    isOpen,
    isMultiple,
    selectedLabel: getSelectedLabel(selectedLabels),
    modalTitle: getModalTitle(title, label),
    optionItems: options.map((option) => ({
      ...option,
      isSelected: selectedValues.includes(option.value),
    })),
    onOpen,
    onClose,
    onSelect,
  }
}
