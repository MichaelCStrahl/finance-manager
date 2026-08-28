import { createContext, useContext } from 'react'

export type TransactionFormScrollContextValue = {
  scrollToEnd: () => void
}

const TransactionFormScrollContext =
  createContext<TransactionFormScrollContextValue | null>(null)

export const TransactionFormScrollProvider =
  TransactionFormScrollContext.Provider

export function useTransactionFormScroll(): TransactionFormScrollContextValue | null {
  return useContext(TransactionFormScrollContext)
}
