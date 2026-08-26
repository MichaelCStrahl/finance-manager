import {
  Text,
  View,
  Modal,
  FlatList,
  Pressable,
  TouchableOpacity,
} from 'react-native'
import { FC } from 'react'
import { Check, ChevronDown } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { appSelectFieldStyles } from '@/src/shared/components/app-select-field/app-select-field.styles'

export type AppSelectOption = {
  value: string
  label: string
}

export type AppSelectFieldProps = {
  label?: string
  placeholder?: string
  options: AppSelectOption[]
  value?: string | null
  isOpen: boolean
  onOpen: () => void
  onClose: () => void
  onChange: (value: string) => void
  error?: string
  disabled?: boolean
  title?: string
}

export const AppSelectField: FC<AppSelectFieldProps> = ({
  label,
  placeholder = 'Selecionar',
  options,
  value,
  isOpen,
  onOpen,
  onClose,
  onChange,
  error,
  disabled = false,
  title,
}) => {
  const selected = options.find((option) => option.value === value)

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
            !selected && appSelectFieldStyles.placeholder,
          ]}
          numberOfLines={1}
        >
          {selected?.label ?? placeholder}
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
            <Text style={appSelectFieldStyles.modalTitle}>
              {title ?? label ?? 'Selecionar'}
            </Text>

            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => {
                const isSelected = item.value === value

                return (
                  <TouchableOpacity
                    style={appSelectFieldStyles.optionRow}
                    activeOpacity={0.85}
                    onPress={() => onChange(item.value)}
                  >
                    <Text
                      style={[
                        appSelectFieldStyles.optionLabel,
                        isSelected && appSelectFieldStyles.optionSelected,
                      ]}
                    >
                      {item.label}
                    </Text>
                    {isSelected && (
                      <Check size={18} color={colors.income} strokeWidth={2.5} />
                    )}
                  </TouchableOpacity>
                )
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  )
}
