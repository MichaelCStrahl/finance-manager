import { FC } from 'react'
import { Calendar } from 'lucide-react-native'
import DateTimePicker from '@react-native-community/datetimepicker'
import { Modal, Platform, Pressable, Text, View } from 'react-native'

import { colors } from '@/src/shared/theme/colors'

import { AppInput } from '@/src/shared/components/app-input/app-input'
import { AppButton } from '@/src/shared/components/app-button/app-button'

import { appDateInputStyles } from '@/src/shared/components/app-date-input/app-date-input.styles'
import type { AppDateInputViewModel } from '@/src/shared/components/app-date-input/use-app-date-input.viewModel'

export const AppDateInputView: FC<AppDateInputViewModel> = ({
  label,
  error,
  value,
  onChangeText,
  onBlur,
  containerStyle,
  placeholder,
  editable,
  isPickerOpen,
  pickerDate,
  modalPaddingBottom,
  onOpenPicker,
  onClosePicker,
  onPickerValueChange,
}) => {
  return (
    <>
      <AppInput
        label={label}
        error={error}
        containerStyle={containerStyle}
        editable={editable}
        keyboardType="number-pad"
        placeholder={placeholder}
        value={value}
        onBlur={onBlur}
        onChangeText={onChangeText}
        maxLength={10}
        returnKeyType="done"
        rightAccessory={
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Abrir calendário"
            disabled={!editable}
            hitSlop={8}
            style={appDateInputStyles.calendarButton}
            onPress={onOpenPicker}
          >
            <Calendar size={20} color={colors.text.muted} />
          </Pressable>
        }
      />

      {Platform.OS === 'ios' && (
        <Modal
          visible={isPickerOpen}
          transparent
          animationType="fade"
          statusBarTranslucent
          onRequestClose={onClosePicker}
        >
          <Pressable
            style={appDateInputStyles.modalBackdrop}
            onPress={onClosePicker}
          >
            <Pressable
              style={[
                appDateInputStyles.modalCard,
                { paddingBottom: modalPaddingBottom },
              ]}
              onPress={(event) => event.stopPropagation()}
            >
              <Text style={appDateInputStyles.modalTitle}>Selecionar data</Text>

              <DateTimePicker
                value={pickerDate}
                mode="date"
                display="inline"
                locale="pt-BR"
                themeVariant="dark"
                accentColor={colors.income}
                style={appDateInputStyles.picker}
                onValueChange={onPickerValueChange}
                onDismiss={onClosePicker}
              />

              <View>
                <AppButton title="Concluir" fullWidth onPress={onClosePicker} />
              </View>
            </Pressable>
          </Pressable>
        </Modal>
      )}
    </>
  )
}
