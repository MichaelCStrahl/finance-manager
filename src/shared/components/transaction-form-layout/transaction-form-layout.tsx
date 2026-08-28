import { FC, type ReactNode } from 'react'

import { TransactionFormLayoutView } from '@/src/shared/components/transaction-form-layout/transaction-form-layout.view'
import type { TransactionFormFooterProps } from '@/src/shared/components/transaction-form-footer/transaction-form-footer'
import { useTransactionFormLayoutViewModel } from '@/src/shared/components/transaction-form-layout/useTransactionFormLayout.viewModel'

export type TransactionFormLayoutProps = TransactionFormFooterProps & {
  children: ReactNode
}

export const TransactionFormLayout: FC<TransactionFormLayoutProps> = ({
  children,
  ...footerProps
}) => {
  const viewModel = useTransactionFormLayoutViewModel({
    hasDeleteAction: footerProps.onDelete != null,
  })

  return (
    <TransactionFormLayoutView {...viewModel} {...footerProps}>
      {children}
    </TransactionFormLayoutView>
  )
}
