import { ScrollView } from 'react-native'
import { FC, type ReactNode } from 'react'

import {
  TransactionFormFooter,
  type TransactionFormFooterProps,
} from '@/src/shared/components/transaction-form-footer/transaction-form-footer'
import { transactionFormLayoutStyles } from '@/src/shared/components/transaction-form-layout/transaction-form-layout.styles'

export type TransactionFormLayoutProps = TransactionFormFooterProps & {
  children: ReactNode
}

export const TransactionFormLayout: FC<TransactionFormLayoutProps> = ({
  children,
  isSubmitting,
  submitError,
  onSubmit,
}) => {
  return (
    <>
      <ScrollView
        style={transactionFormLayoutStyles.scroll}
        contentContainerStyle={transactionFormLayoutStyles.fields}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>

      <TransactionFormFooter
        isSubmitting={isSubmitting}
        submitError={submitError}
        onSubmit={onSubmit}
      />
    </>
  )
}
