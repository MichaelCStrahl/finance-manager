import {
  Text,
  View,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { FC } from 'react'
import { X } from 'lucide-react-native'

import { colors } from '@/src/shared/theme/colors'

import { KeyboardOverlay } from '@/src/shared/components/keyboard-overlay/keyboard-overlay'

import { appBottomSheetStyles } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet.styles'
import type { AppBottomSheetViewModel } from '@/src/shared/components/app-bottom-sheet/useAppBottomSheet.viewModel'

export const AppBottomSheetView: FC<AppBottomSheetViewModel> = ({
  visible,
  onClose,
  title,
  sheetPaddingBottom,
  children,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <KeyboardOverlay>
        <View style={appBottomSheetStyles.backdrop}>
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Fechar"
          />

          <View
            style={[
              appBottomSheetStyles.sheet,
              { paddingBottom: sheetPaddingBottom },
            ]}
          >
            <View style={appBottomSheetStyles.handleArea}>
              <View style={appBottomSheetStyles.handle} />
            </View>

            <View style={appBottomSheetStyles.header}>
              <Text style={appBottomSheetStyles.title}>{title}</Text>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Fechar"
                style={appBottomSheetStyles.closeButton}
                onPress={onClose}
                hitSlop={8}
              >
                <X size={22} color={colors.text.secondary} />
              </TouchableOpacity>
            </View>

            <View style={appBottomSheetStyles.body}>{children}</View>
          </View>
        </View>
      </KeyboardOverlay>
    </Modal>
  )
}
