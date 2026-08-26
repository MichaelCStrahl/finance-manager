import { z } from 'zod'

/**
 * First slice of the new-transaction form schema (§6.2).
 * Income fields are validated here; expense-only fields come in a later step.
 */

export const transactionKindSchema = z.enum(['income', 'expense'], {
  message: 'Selecione o tipo.',
})

export const newIncomeFormSchema = z
  .object({
    kind: z.literal('income'),
    name: z
      .string({ message: 'Informe o nome.' })
      .trim()
      .min(1, 'Informe o nome.'),
    amountCents: z
      .number({
        message: 'Informe o valor.',
      })
      .int('Informe um valor válido.')
      .positive('Informe um valor maior que zero.'),
    occurredOn: z
      .string({ message: 'Informe a data.' })
      .regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe uma data válida.'),
    recurrenceType: z.enum(['once', 'fixed', 'indefinite'], {
      message: 'Selecione a recorrência.',
    }),
    recurrenceMonths: z.number().int().min(1).nullable(),
    comment: z
      .string()
      .trim()
      .max(500, 'Comentário deve ter no máximo 500 caracteres.')
      .nullable(),
  })
  .refine(
    (data) => data.recurrenceType !== 'fixed' || data.recurrenceMonths != null,
    {
      path: ['recurrenceMonths'],
      error: 'Informe a quantidade de meses.',
    },
  )
  .refine(
    (data) => data.recurrenceType === 'fixed' || data.recurrenceMonths == null,
    {
      path: ['recurrenceMonths'],
      error: 'Quantidade de meses só se aplica à recorrência fixa.',
    },
  )

export type NewIncomeFormValues = z.infer<typeof newIncomeFormSchema>
