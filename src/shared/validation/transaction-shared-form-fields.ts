import { commentSchema } from '@/src/shared/validation/comment-schema'
import { occurredOnSchema } from '@/src/shared/validation/occurred-on-schema'
import { amountCentsSchema } from '@/src/shared/validation/amount-cents-schema'
import { recurrenceTypeSchema } from '@/src/shared/validation/recurrence-type-schema'
import { transactionNameSchema } from '@/src/shared/validation/transaction-name-schema'
import { recurrenceMonthsSchema } from '@/src/shared/validation/recurrence-months-schema'

export const transactionSharedFormFields = {
  name: transactionNameSchema,
  amountCents: amountCentsSchema,
  occurredOn: occurredOnSchema,
  recurrenceType: recurrenceTypeSchema,
  recurrenceMonths: recurrenceMonthsSchema,
  comment: commentSchema,
}
