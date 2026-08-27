import {
  View,
  Text,
  Modal,
  FlatList,
  Pressable,
  TouchableOpacity,
} from 'react-native'
import { Check, ChevronDown } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { AppButton } from '@/src/shared/components/app-button/app-button'

import { appSelectFieldStyles } from '@/src/shared/components/app-select-field/app-select-field.styles'
import type { AppSelectFieldViewModel } from '@/src/shared/components/app-select-field/useAppSelectField.viewModel'

export function AppSelectFieldView<T extends string>({
  label,
  placeholder,
  error,
  disabled,
  isOpen,
  isMultiple,
  selectedLabel,
  modalTitle,
  optionItems,
  onOpen,
  onClose,
  onSelect,
}: AppSelectFieldViewModel<T>) {
  return (
    <View style={appSelectFieldStyles.wrapper}>
      {!!label && <Text style={appSelectFieldStyles.label}>{label}</Text>}

      <TouchableOpacity
        accessibilityRole="button"
        disabled={disabled}
        activeOpacity={0.85}
        style={[
          appSelectFieldStyles.field,
          !!error && appSelectFieldStyles.fieldError,
          disabled && appSelectFieldStyles.fieldDisabled,
        ]}
        onPress={onOpen}
      >
        <Text
          style={[
            appSelectFieldStyles.value,
            !selectedLabel && appSelectFieldStyles.placeholder,
          ]}
          numberOfLines={1}
        >
          {selectedLabel ?? placeholder}
        </Text>
        <ChevronDown size={18} color={colors.text.muted} />
      </TouchableOpacity>

      {!!error && <Text style={appSelectFieldStyles.error}>{error}</Text>}

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={onClose}
      >
        <Pressable
          style={appSelectFieldStyles.modalBackdrop}
          onPress={onClose}
        >
          <Pressable
            style={appSelectFieldStyles.modalCard}
            onPress={(event) => event.stopPropagation()}
          >
            <Text style={appSelectFieldStyles.modalTitle}>{modalTitle}</Text>

            <FlatList
              data={optionItems}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={appSelectFieldStyles.optionRow}
                  activeOpacity={0.85}
                  onPress={() => onSelect(item.value)}
                >
                  <Text
                    style={[
                      appSelectFieldStyles.optionLabel,
                      item.isSelected && appSelectFieldStyles.optionSelected,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {item.isSelected && (
                    <Check size={18} color={colors.income} strokeWidth={2.5} />
                  )}
                </TouchableOpacity>
              )}
            />

            {isMultiple && (
              <View style={appSelectFieldStyles.modalFooter}>
                <AppButton title="Concluir" fullWidth onPress={onClose} />
              </View>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  )
}
