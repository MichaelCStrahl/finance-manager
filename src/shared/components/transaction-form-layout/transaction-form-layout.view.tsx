import { ScrollView } from 'react-native'
import { FC, type ReactNode } from 'react'

import {
  TransactionFormFooter,
  type TransactionFormFooterProps,
} from '@/src/shared/components/transaction-form-footer/transaction-form-footer'
import { TransactionFormScrollProvider } from '@/src/shared/components/transaction-form-layout/transaction-form-scroll-context'
import { transactionFormLayoutStyles } from '@/src/shared/components/transaction-form-layout/transaction-form-layout.styles'
import type { TransactionFormLayoutViewModel } from '@/src/shared/components/transaction-form-layout/useTransactionFormLayout.viewModel'

type TransactionFormLayoutViewProps = TransactionFormLayoutViewModel &
  TransactionFormFooterProps & {
    children: ReactNode
  }

export const TransactionFormLayoutView: FC<TransactionFormLayoutViewProps> = ({
  children,
  scrollRef,
  scrollToEnd,
  onContentSizeChange,
  fieldsContentStyle,
  ...footerProps
}) => {
  return (
    <TransactionFormScrollProvider value={{ scrollToEnd }}>
      <ScrollView
        ref={scrollRef}
        style={transactionFormLayoutStyles.scroll}
        contentContainerStyle={fieldsContentStyle}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        onContentSizeChange={onContentSizeChange}
      >
        {children}
      </ScrollView>

      <TransactionFormFooter {...footerProps} />
    </TransactionFormScrollProvider>
  )
}
