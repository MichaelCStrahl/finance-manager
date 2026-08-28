import { z } from 'zod'

import { withRecurrenceRules } from '@/src/shared/validation/with-recurrence-rules'

import { transactionSharedFormFields } from '@/src/shared/validation/transaction-shared-form-fields'

export const incomeFormSchema = withRecurrenceRules(
  z.object(transactionSharedFormFields),
)

export type IncomeFormValues = z.infer<typeof incomeFormSchema>
