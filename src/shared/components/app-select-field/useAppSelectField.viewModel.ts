import { useState } from 'react'

export type AppSelectOption<T extends string = string> = {
  value: T
  label: string
}

export type AppSelectFieldViewModelParams<T extends string = string> = {
  label?: string
  placeholder?: string
  options: AppSelectOption<T>[]
  value?: T | null
  onChange: (value: T) => void
  error?: string
  disabled?: boolean
  title?: string
}

export type AppSelectOptionItem<T extends string = string> = AppSelectOption<T> & {
  isSelected: boolean
}

export type AppSelectFieldViewModel<T extends string = string> = {
  label?: string
  placeholder: string
  error?: string
  disabled: boolean
  isOpen: boolean
  selectedLabel?: string
  modalTitle: string
  optionItems: AppSelectOptionItem<T>[]
  onOpen: () => void
  onClose: () => void
  onSelect: (value: T) => void
}

export const useAppSelectFieldViewModel = <T extends string = string>({
  label,
  placeholder = 'Selecionar',
  options,
  value,
  onChange,
  error,
  disabled = false,
  title,
}: AppSelectFieldViewModelParams<T>): AppSelectFieldViewModel<T> => {
  const [isOpen, setIsOpen] = useState(false)
  const selected = options.find((option) => option.value === value)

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
    setIsOpen(false)
    onChange(nextValue)
  }

  return {
    label,
    placeholder,
    error,
    disabled,
    isOpen,
    selectedLabel: selected?.label,
    modalTitle: title ?? label ?? 'Selecionar',
    optionItems: options.map((option) => ({
      ...option,
      isSelected: option.value === value,
    })),
    onOpen,
    onClose,
    onSelect,
  }
}
