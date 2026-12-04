import { useState } from 'react'
import { Keyboard, Platform } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  DateTimePickerAndroid,
  type DateTimePickerChangeEvent,
} from '@react-native-community/datetimepicker'
import type { StyleProp, ViewStyle } from 'react-native'

import { maskDisplayDate } from '@/src/shared/utils/mask-display-date'

import { displayDateToPickerDate } from '@/src/shared/components/app-date-input/helpers/display-date-to-picker-date'
import { pickerDateToDisplayDate } from '@/src/shared/components/app-date-input/helpers/picker-date-to-display-date'

export type AppDateInputViewModelParams = {
  label?: string
  error?: string
  value: string
  onChangeText: (value: string) => void
  onBlur?: () => void
  containerStyle?: StyleProp<ViewStyle>
  placeholder?: string
  editable?: boolean
}

export type AppDateInputViewModel = {
  label: string
  error?: string
  value: string
  onChangeText: (text: string) => void
  onBlur?: () => void
  containerStyle?: StyleProp<ViewStyle>
  placeholder: string
  editable: boolean
  isPickerOpen: boolean
  pickerDate: Date
  modalPaddingBottom: number
  onOpenPicker: () => void
  onClosePicker: () => void
  onPickerValueChange: (
    event: DateTimePickerChangeEvent,
    selectedDate: Date,
  ) => void
}

export const useAppDateInputViewModel = ({
  label = 'Data',
  error,
  value,
  onChangeText,
  onBlur,
  containerStyle,
  placeholder = 'dd/mm/aaaa',
  editable = true,
}: AppDateInputViewModelParams): AppDateInputViewModel => {
  const insets = useSafeAreaInsets()
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const pickerDate = displayDateToPickerDate(value)

  const handleChangeText = (text: string) => {
    onChangeText(maskDisplayDate(text))
  }

  const applyPickerDate = (selectedDate: Date) => {
    onChangeText(pickerDateToDisplayDate(selectedDate))
  }

  const onPickerValueChange = (
    _event: DateTimePickerChangeEvent,
    selectedDate: Date,
  ) => {
    applyPickerDate(selectedDate)
  }

  const onOpenPicker = () => {
    if (!editable) {
      return
    }

    Keyboard.dismiss()

    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: pickerDate,
        mode: 'date',
        display: 'calendar',
        onValueChange: onPickerValueChange,
      })
      return
    }

    setIsPickerOpen(true)
  }

  const onClosePicker = () => {
    setIsPickerOpen(false)
  }

  return {
    label,
    error,
    value,
    onChangeText: handleChangeText,
    onBlur,
    containerStyle,
    placeholder,
    editable,
    isPickerOpen,
    pickerDate,
    modalPaddingBottom: Math.max(insets.bottom, 24),
    onOpenPicker,
    onClosePicker,
    onPickerValueChange,
  }
}
