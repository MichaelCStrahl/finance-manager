import { z } from 'zod'
import { isValid, parseISO } from 'date-fns'

/**
 * New-transaction form schema (§6.2).
 * Shared fields first; expense-only fields come in a later step.
 */

export const transactionKindSchema = z.enum(['income', 'expense'], {
  message: 'Selecione o tipo.',
})

export const transactionNameSchema = z
  .string({ message: 'Informe o nome.' })
  .trim()
  .min(1, 'Informe o nome.')

export const amountCentsSchema = z
  .number({ message: 'Informe o valor.' })
  .int('Informe um valor válido.')
  .positive('Informe um valor maior que zero.')

export const occurredOnSchema = z
  .string({ message: 'Informe a data.' })
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe uma data válida.')
  .refine((value) => isValid(parseISO(value)), 'Informe uma data válida.')

export const recurrenceTypeSchema = z.enum(['once', 'fixed', 'indefinite'], {
  message: 'Selecione a recorrência.',
})

const recurrenceMonthsSchema = z.number().int().min(1).nullable()

export const COMMENT_MAX_LENGTH = 500

export const commentSchema = z
  .string()
  .trim()
  .max(COMMENT_MAX_LENGTH, 'Comentário deve ter no máximo 500 caracteres.')

function withRecurrenceRules<
  Schema extends z.ZodType<{
    recurrenceType: RecurrenceType
    recurrenceMonths: number | null
  }>,
>(schema: Schema) {
  return schema
    .refine(
      (data) =>
        data.recurrenceType !== 'fixed' || data.recurrenceMonths != null,
      {
        path: ['recurrenceMonths'],
        error: 'Informe a quantidade de meses.',
      },
    )
    .refine(
      (data) =>
        data.recurrenceType === 'fixed' || data.recurrenceMonths == null,
      {
        path: ['recurrenceMonths'],
        error: 'Quantidade de meses só se aplica à recorrência personalizada.',
      },
    )
}

export const newIncomeFormSchema = withRecurrenceRules(
  z.object({
    kind: z.literal('income'),
    name: transactionNameSchema,
    amountCents: amountCentsSchema,
    occurredOn: occurredOnSchema,
    recurrenceType: recurrenceTypeSchema,
    recurrenceMonths: recurrenceMonthsSchema,
    comment: commentSchema.nullable(),
  }),
)

export type NewIncomeFormValues = z.infer<typeof newIncomeFormSchema>

export const newTransactionFormSchema = withRecurrenceRules(
  z.object({
    kind: transactionKindSchema,
    name: transactionNameSchema,
    amountCents: amountCentsSchema,
    occurredOn: occurredOnSchema,
    recurrenceType: recurrenceTypeSchema,
    recurrenceMonths: recurrenceMonthsSchema,
    comment: commentSchema,
  }),
)

export type NewTransactionFormValues = z.infer<typeof newTransactionFormSchema>
