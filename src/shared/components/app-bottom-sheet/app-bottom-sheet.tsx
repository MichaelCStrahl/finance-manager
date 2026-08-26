import { FC, type ReactNode } from 'react'
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { X } from 'lucide-react-native'

import { appBottomSheetStyles } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet.styles'
import { KeyboardOverlay } from '@/src/shared/components/keyboard-overlay/keyboard-overlay'
import { colors } from '@/src/shared/theme/colors'

export type AppBottomSheetProps = {
  visible: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

/**
 * Lightweight bottom sheet (Modal).
 * Keyboard avoidance is handled by KeyboardOverlay.
 */
export const AppBottomSheet: FC<AppBottomSheetProps> = ({
  visible,
  onClose,
  title,
  children,
}) => {
  const insets = useSafeAreaInsets()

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
              { paddingBottom: Math.max(insets.bottom, 32) },
            ]}
          >
            <View style={appBottomSheetStyles.handleArea}>
              <View style={appBottomSheetStyles.handle} />
            </View>

            <View style={appBottomSheetStyles.header}>
              <Text style={appBottomSheetStyles.title}>
                {title ?? 'Detalhes'}
              </Text>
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
