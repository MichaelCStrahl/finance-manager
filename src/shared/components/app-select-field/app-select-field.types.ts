export type AppSelectOption<T extends string = string> = {
  value: T
  label: string
  canDelete?: boolean
}

type AppSelectFieldBaseParams<T extends string> = {
  label?: string
  placeholder?: string
  options: AppSelectOption<T>[]
  error?: string
  disabled?: boolean
  title?: string
  createLabel?: string
  onCreateOption?: (name: string) => Promise<T | void>
  onDeleteOption?: (value: T) => Promise<void>
}

export type AppSelectFieldViewModelParams<T extends string = string> =
  AppSelectFieldBaseParams<T> &
    (
      | {
          multiple?: false
          value?: T | null
          onChange: (value: T) => void
        }
      | {
          multiple: true
          value: T[]
          onChange: (value: T[]) => void
        }
    )

export type AppSelectOptionItem<T extends string = string> = AppSelectOption<T> & {
  isSelected: boolean
}

export type AppSelectFieldViewModel<T extends string = string> = {
  label?: string
  placeholder: string
  error?: string
  disabled: boolean
  isOpen: boolean
  isMultiple: boolean
  isCreating: boolean
  createLabel?: string
  createDraft: string
  createError?: string
  isCreateSubmitting: boolean
  selectedLabel?: string
  modalTitle: string
  optionItems: AppSelectOptionItem<T>[]
  onOpen: () => void
  onClose: () => void
  onSelect: (value: T) => void
  onStartCreate: () => void
  onCancelCreate: () => void
  onChangeCreateDraft: (value: string) => void
  onSubmitCreate: () => void
  onDeleteOption?: (value: T) => void
}
