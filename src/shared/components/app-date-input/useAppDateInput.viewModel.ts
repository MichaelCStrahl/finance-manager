import { useState } from 'react'
import { Platform } from 'react-native'
import {
  DateTimePickerAndroid,
  type DateTimePickerEvent,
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
  onOpenPicker: () => void
  onClosePicker: () => void
  onPickerChange: (event: DateTimePickerEvent, selectedDate?: Date) => void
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
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const pickerDate = displayDateToPickerDate(value)

  const handleChangeText = (text: string) => {
    onChangeText(maskDisplayDate(text))
  }

  const applyPickerDate = (selectedDate: Date) => {
    onChangeText(pickerDateToDisplayDate(selectedDate))
  }

  const handlePickerChange = (
    event: DateTimePickerEvent,
    selectedDate?: Date,
  ) => {
    if (Platform.OS === 'android') {
      setIsPickerOpen(false)
    }

    if (event.type === 'dismissed') {
      setIsPickerOpen(false)
      return
    }

    if (selectedDate == null) {
      return
    }

    applyPickerDate(selectedDate)
  }

  const onOpenPicker = () => {
    if (!editable) {
      return
    }

    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: pickerDate,
        mode: 'date',
        display: 'calendar',
        onChange: handlePickerChange,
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
    onOpenPicker,
    onClosePicker,
    onPickerChange: handlePickerChange,
  }
}
