import { FC } from 'react'
import { Text, View } from 'react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { transactionFormFooterStyles } from '@/src/shared/components/transaction-form-footer/transaction-form-footer.styles'

export type TransactionFormFooterProps = {
  submitTitle: string
  isSubmitting: boolean
  isDeleting?: boolean
  submitError?: string
  onSubmit: () => void
  onDelete?: () => void
}

export const TransactionFormFooter: FC<TransactionFormFooterProps> = ({
  submitTitle,
  isSubmitting,
  isDeleting = false,
  submitError,
  onSubmit,
  onDelete,
}) => {
  return (
    <View style={transactionFormFooterStyles.footer}>
      {!!submitError && (
        <Text style={transactionFormFooterStyles.submitError}>
          {submitError}
        </Text>
      )}

      <AppButton
        title={submitTitle}
        fullWidth
        isLoading={isSubmitting}
        disabled={isDeleting}
        onPress={onSubmit}
      />

      {onDelete && (
        <AppButton
          title="Excluir"
          variant="danger"
          fullWidth
          isLoading={isDeleting}
          disabled={isSubmitting}
          onPress={onDelete}
        />
      )}
    </View>
  )
}
