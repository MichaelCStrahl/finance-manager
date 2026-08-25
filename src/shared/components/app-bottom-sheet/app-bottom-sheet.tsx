import {
  Text,
  View,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
} from 'react-native'
import { X } from 'lucide-react-native'
import { FC, type ReactNode } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { colors } from '@/src/shared/theme/colors'

import { appBottomSheetStyles } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet.styles'

export type AppBottomSheetProps = {
  visible: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

/**
 * Lightweight bottom sheet (Modal).
 * Covers the create/edit MVP flow; can later be swapped for @gorhom/bottom-sheet
 * without changing the feature contract (visible / onClose / title / children).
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
            { paddingBottom: Math.max(insets.bottom, 16) },
          ]}
        >
          <KeyboardAvoidingView
            style={appBottomSheetStyles.keyboard}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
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
          </KeyboardAvoidingView>
        </View>
      </View>
    </Modal>
  )
}
