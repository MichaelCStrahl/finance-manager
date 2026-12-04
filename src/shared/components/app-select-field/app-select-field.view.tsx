import {
  View,
  Text,
  Modal,
  FlatList,
  Pressable,
  TouchableOpacity,
} from 'react-native'
import { Check, ChevronDown, Trash2 } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'
import { getTagChipColors } from '@/src/shared/utils/get-tag-chip-colors'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { AppInput } from '@/src/shared/components/app-input/app-input'
import { KeyboardOverlay } from '@/src/shared/components/keyboard-overlay/keyboard-overlay'

import { appSelectFieldStyles } from '@/src/shared/components/app-select-field/app-select-field.styles'
import type { AppSelectFieldViewModel } from '@/src/shared/components/app-select-field/use-app-select-field.viewModel'

export function AppSelectFieldView<T extends string>({
  label,
  placeholder,
  error,
  disabled,
  isOpen,
  isMultiple,
  isCreating,
  appearance,
  createLabel,
  createDraft,
  createError,
  isCreateSubmitting,
  selectedLabel,
  selectedOptions,
  modalTitle,
  modalPaddingBottom,
  optionItems,
  onOpen,
  onClose,
  onSelect,
  onStartCreate,
  onCancelCreate,
  onChangeCreateDraft,
  onSubmitCreate,
  onDeleteOption,
}: AppSelectFieldViewModel<T>) {
  const isTagAppearance = appearance === 'tag'
  const createPreviewName = createDraft.trim()
  const showSelectedChips = isTagAppearance && selectedOptions.length > 0

  let createPreviewColors = null

  if (isTagAppearance && createPreviewName.length > 0) {
    createPreviewColors = getTagChipColors(createPreviewName)
  }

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
        {showSelectedChips && (
          <View style={appSelectFieldStyles.selectedChips}>
            {selectedOptions.map((option) => {
              const chipColors = getTagChipColors(option.label)

              return (
                <View
                  key={option.value}
                  style={[
                    appSelectFieldStyles.tagChip,
                    { backgroundColor: chipColors.backgroundColor },
                  ]}
                >
                  <Text
                    style={[
                      appSelectFieldStyles.tagChipText,
                      { color: chipColors.textColor },
                    ]}
                  >
                    {option.label}
                  </Text>
                </View>
              )
            })}
          </View>
        )}

        {!showSelectedChips && (
          <Text
            style={[
              appSelectFieldStyles.value,
              !selectedLabel && appSelectFieldStyles.placeholder,
            ]}
            numberOfLines={1}
          >
            {selectedLabel ?? placeholder}
          </Text>
        )}
        <ChevronDown size={18} color={colors.text.muted} />
      </TouchableOpacity>

      {!!error && <Text style={appSelectFieldStyles.error}>{error}</Text>}

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={onClose}
      >
        <Pressable
          style={appSelectFieldStyles.modalBackdrop}
          onPress={onClose}
        >
          <KeyboardOverlay
            pointerEvents="box-none"
            style={appSelectFieldStyles.modalOverlay}
          >
            <Pressable
              style={[
                appSelectFieldStyles.modalCard,
                { paddingBottom: modalPaddingBottom },
              ]}
              onPress={(event) => event.stopPropagation()}
            >
              <Text style={appSelectFieldStyles.modalTitle}>{modalTitle}</Text>

              {isCreating && (
                <View style={appSelectFieldStyles.createForm}>
                  <AppInput
                    label="Nome"
                    placeholder="Digite o nome"
                    value={createDraft}
                    error={createError}
                    onChangeText={onChangeCreateDraft}
                    autoCapitalize="sentences"
                    autoFocus
                    returnKeyType="done"
                    onSubmitEditing={onSubmitCreate}
                  />

                  {createPreviewColors && (
                    <View style={appSelectFieldStyles.createPreview}>
                      <Text style={appSelectFieldStyles.createPreviewLabel}>
                        Pré-visualização
                      </Text>
                      <View
                        style={[
                          appSelectFieldStyles.optionTagChip,
                          {
                            backgroundColor:
                              createPreviewColors.backgroundColor,
                            alignSelf: 'flex-start',
                          },
                        ]}
                      >
                        <Text
                          style={[
                            appSelectFieldStyles.tagChipText,
                            { color: createPreviewColors.textColor },
                          ]}
                        >
                          {createPreviewName}
                        </Text>
                      </View>
                    </View>
                  )}

                  <View style={appSelectFieldStyles.createActions}>
                    <AppButton
                      title="Cancelar"
                      variant="secondary"
                      style={appSelectFieldStyles.createActionButton}
                      onPress={onCancelCreate}
                      disabled={isCreateSubmitting}
                    />
                    <AppButton
                      title="Salvar"
                      style={appSelectFieldStyles.createActionButton}
                      onPress={onSubmitCreate}
                      isLoading={isCreateSubmitting}
                    />
                  </View>
                </View>
              )}

              {!isCreating && (
                <>
                  <FlatList
                    data={optionItems}
                    keyExtractor={(item) => item.value}
                    renderItem={({ item }) => {
                      let chipColors = null

                      if (isTagAppearance) {
                        chipColors = getTagChipColors(item.label)
                      }

                      return (
                        <View style={appSelectFieldStyles.optionRow}>
                          <TouchableOpacity
                            style={appSelectFieldStyles.optionMain}
                            activeOpacity={0.85}
                            onPress={() => onSelect(item.value)}
                          >
                            {chipColors != null && (
                              <View
                                style={[
                                  appSelectFieldStyles.optionTagChip,
                                  {
                                    backgroundColor:
                                      chipColors.backgroundColor,
                                  },
                                ]}
                              >
                                <Text
                                  style={[
                                    appSelectFieldStyles.tagChipText,
                                    { color: chipColors.textColor },
                                  ]}
                                >
                                  {item.label}
                                </Text>
                              </View>
                            )}

                            {chipColors == null && (
                              <Text
                                style={[
                                  appSelectFieldStyles.optionLabel,
                                  item.isSelected &&
                                    appSelectFieldStyles.optionSelected,
                                ]}
                              >
                                {item.label}
                              </Text>
                            )}
                            {item.isSelected && (
                              <Check
                                size={18}
                                color={colors.income}
                                strokeWidth={2.5}
                              />
                            )}
                          </TouchableOpacity>

                          {item.canDelete === true && onDeleteOption && (
                            <TouchableOpacity
                              accessibilityRole="button"
                              accessibilityLabel={`Excluir ${item.label}`}
                              hitSlop={8}
                              style={appSelectFieldStyles.deleteButton}
                              onPress={() => onDeleteOption(item.value)}
                            >
                              <Trash2 size={18} color={colors.danger} />
                            </TouchableOpacity>
                          )}
                        </View>
                      )
                    }}
                  />

                  <View style={appSelectFieldStyles.modalFooter}>
                    {createLabel && (
                      <AppButton
                        title={createLabel}
                        variant="secondary"
                        fullWidth
                        onPress={onStartCreate}
                      />
                    )}

                    {isMultiple && (
                      <AppButton title="Concluir" fullWidth onPress={onClose} />
                    )}
                  </View>
                </>
              )}
            </Pressable>
          </KeyboardOverlay>
        </Pressable>
      </Modal>
    </View>
  )
}
