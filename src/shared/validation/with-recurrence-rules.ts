import { z } from 'zod'

export function withRecurrenceRules<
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
