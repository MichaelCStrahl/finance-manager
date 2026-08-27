import { z } from 'zod'

import { withRecurrenceRules } from '@/src/shared/validation/with-recurrence-rules'

import { transactionSharedFormFields } from '@/src/shared/validation/transaction-shared-form-fields'

export const newIncomeFormSchema = withRecurrenceRules(
  z.object(transactionSharedFormFields),
)

export type NewIncomeFormValues = z.infer<typeof newIncomeFormSchema>
