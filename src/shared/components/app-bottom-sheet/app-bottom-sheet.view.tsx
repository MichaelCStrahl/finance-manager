import { Text, View, Modal, Pressable, StyleSheet, Animated } from 'react-native'
import { FC } from 'react'

import { KeyboardOverlay } from '@/src/shared/components/keyboard-overlay/keyboard-overlay'

import { appBottomSheetStyles } from '@/src/shared/components/app-bottom-sheet/app-bottom-sheet.styles'
import type { AppBottomSheetViewModel } from '@/src/shared/components/app-bottom-sheet/use-app-bottom-sheet.viewModel'

export const AppBottomSheetView: FC<AppBottomSheetViewModel> = ({
  visible,
  onClose,
  title,
  sheetPaddingBottom,
  sheetTranslateY,
  backdropOpacity,
  dragPanHandlers,
  modalAnimationType,
  children,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType={modalAnimationType}
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View style={appBottomSheetStyles.backdropRoot}>
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            appBottomSheetStyles.backdropDim,
            { opacity: backdropOpacity },
          ]}
        />

        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Fechar"
        />

        <KeyboardOverlay
          pointerEvents="box-none"
          style={appBottomSheetStyles.sheetContainer}
        >
          <Animated.View
            style={[
              appBottomSheetStyles.sheet,
              {
                paddingBottom: sheetPaddingBottom,
                transform: [{ translateY: sheetTranslateY }],
              },
            ]}
          >
            <View
              {...dragPanHandlers}
              style={appBottomSheetStyles.dragArea}
              accessibilityRole="adjustable"
              accessibilityLabel="Arraste para baixo para fechar"
            >
              <View style={appBottomSheetStyles.handleArea}>
                <View style={appBottomSheetStyles.handle} />
              </View>

              <View style={appBottomSheetStyles.header}>
                <Text style={appBottomSheetStyles.title}>{title}</Text>
              </View>
            </View>

            <View style={appBottomSheetStyles.body}>{children}</View>
          </Animated.View>
        </KeyboardOverlay>
      </View>
    </Modal>
  )
}
