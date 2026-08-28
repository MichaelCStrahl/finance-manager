import { z } from 'zod'

import { withRecurrenceRules } from '@/src/shared/validation/with-recurrence-rules'
import { transactionSharedFormFields } from '@/src/shared/validation/transaction-shared-form-fields'

export const expenseFormSchema = withRecurrenceRules(
  z.object({
    ...transactionSharedFormFields,
    categoryId: z.string().min(1, 'Selecione a categoria.'),
    paymentMethodId: z.string().min(1, 'Selecione a forma de pagamento.'),
    tagIds: z.array(z.string()),
  }),
)

export type ExpenseFormValues = z.infer<typeof expenseFormSchema>
