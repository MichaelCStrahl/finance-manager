import { useState } from 'react'
import { Alert, Keyboard } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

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
    createLabel,
    appearance = 'default',
    onCreateOption,
    onDeleteOption,
  } = params
  const insets = useSafeAreaInsets()
  const [isOpen, setIsOpen] = useState(false)
  const [isCreating, setIsCreating] = useState(false)
  const [createDraft, setCreateDraft] = useState('')
  const [createError, setCreateError] = useState<string | undefined>()
  const [isCreateSubmitting, setIsCreateSubmitting] = useState(false)
  const isMultiple = params.multiple === true
  const selectedValues = getSelectedValues(params)
  const selectedOptions = options.filter((option) =>
    selectedValues.includes(option.value),
  )
  const selectedLabels = selectedOptions.map((option) => option.label)
  const canCreate = createLabel != null && onCreateOption != null

  const resetCreateState = () => {
    setIsCreating(false)
    setCreateDraft('')
    setCreateError(undefined)
    setIsCreateSubmitting(false)
  }

  const onOpen = () => {
    if (disabled) {
      return
    }

    Keyboard.dismiss()
    setIsOpen(true)
  }

  const onClose = () => {
    Keyboard.dismiss()
    setIsOpen(false)
    resetCreateState()
  }

  const onSelect = (nextValue: T) => {
    if (params.multiple === true) {
      const nextValues = toggleSelectedValue(params.value, nextValue)
      params.onChange(nextValues)
      return
    }

    params.onChange(nextValue)
    setIsOpen(false)
    resetCreateState()
  }

  const onStartCreate = () => {
    if (!canCreate) {
      return
    }

    setIsCreating(true)
    setCreateError(undefined)
  }

  const onCancelCreate = () => {
    resetCreateState()
  }

  const onChangeCreateDraft = (value: string) => {
    setCreateDraft(value)
    setCreateError(undefined)
  }

  const onSubmitCreate = () => {
    if (!onCreateOption) {
      return
    }

    const trimmedName = createDraft.trim()

    if (trimmedName.length === 0) {
      setCreateError('Informe um nome.')
      return
    }

    setIsCreateSubmitting(true)
    setCreateError(undefined)

    void onCreateOption(trimmedName)
      .then((createdValue) => {
        resetCreateState()

        if (createdValue == null) {
          return
        }

        if (params.multiple === true) {
          params.onChange([...params.value, createdValue])
          return
        }

        params.onChange(createdValue)
        setIsOpen(false)
      })
      .catch((createOptionError: unknown) => {
        if (createOptionError instanceof Error) {
          setCreateError(createOptionError.message)
          return
        }

        setCreateError('Não foi possível criar.')
      })
      .finally(() => {
        setIsCreateSubmitting(false)
      })
  }

  const handleDeleteOption = (value: T) => {
    if (!onDeleteOption) {
      return
    }

    Alert.alert('Excluir', 'Tem certeza que deseja excluir este item?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          void onDeleteOption(value).catch((deleteError: unknown) => {
            const message =
              deleteError instanceof Error
                ? deleteError.message
                : 'Não foi possível excluir.'

            Alert.alert('Não foi possível excluir', message)
          })
        },
      },
    ])
  }

  return {
    label,
    placeholder,
    error,
    disabled,
    isOpen,
    isMultiple,
    isCreating,
    appearance,
    createLabel: canCreate ? createLabel : undefined,
    createDraft,
    createError,
    isCreateSubmitting,
    selectedLabel: getSelectedLabel(selectedLabels),
    selectedOptions,
    modalTitle: getModalTitle(title, label),
    modalPaddingBottom: Math.max(insets.bottom, 24),
    optionItems: options.map((option) => ({
      ...option,
      isSelected: selectedValues.includes(option.value),
    })),
    onOpen,
    onClose,
    onSelect,
    onStartCreate,
    onCancelCreate,
    onChangeCreateDraft,
    onSubmitCreate,
    onDeleteOption: onDeleteOption ? handleDeleteOption : undefined,
  }
}
