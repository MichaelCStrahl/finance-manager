import { FC } from 'react'
import { Modal, Text, View } from 'react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { appConfirmDialogStyles } from '@/src/shared/components/app-confirm-dialog/app-confirm-dialog.styles'
import type { AppConfirmDialogProps } from '@/src/shared/components/app-confirm-dialog/app-confirm-dialog.types'

export const AppConfirmDialogView: FC<AppConfirmDialogProps> = ({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel,
  confirmDestructive = false,
  onConfirm,
  onCancel,
}) => {
  const showCancel = cancelLabel != null && cancelLabel.length > 0

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <View style={appConfirmDialogStyles.root}>
        <View style={appConfirmDialogStyles.card}>
          <Text style={appConfirmDialogStyles.title}>{title}</Text>
          <Text style={appConfirmDialogStyles.message}>{message}</Text>

          <View style={appConfirmDialogStyles.actions}>
            <AppButton
              title={confirmLabel}
              variant={confirmDestructive ? 'danger' : 'primary'}
              fullWidth
              onPress={onConfirm}
            />
            {showCancel && (
              <AppButton
                title={cancelLabel}
                variant="secondary"
                fullWidth
                onPress={onCancel}
              />
            )}
          </View>
        </View>
      </View>
    </Modal>
  )
}
