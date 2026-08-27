import { FC } from 'react'
import { Text, View } from 'react-native'

import { AppButton } from '@/src/shared/components/app-button/app-button'
import { transactionFormFooterStyles } from '@/src/shared/components/transaction-form-footer/transaction-form-footer.styles'

export type TransactionFormFooterProps = {
  isSubmitting: boolean
  submitError?: string
  onSubmit: () => void
}

export const TransactionFormFooter: FC<TransactionFormFooterProps> = ({
  isSubmitting,
  submitError,
  onSubmit,
}) => {
  return (
    <View style={transactionFormFooterStyles.footer}>
      {!!submitError && (
        <Text style={transactionFormFooterStyles.submitError}>
          {submitError}
        </Text>
      )}

      <AppButton
        title="Cadastrar"
        fullWidth
        isLoading={isSubmitting}
        onPress={onSubmit}
      />
    </View>
  )
}
