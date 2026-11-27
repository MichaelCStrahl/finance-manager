import { z } from 'zod'

export const recurrenceMonthsSchema = z
  .number()
  .int('Informe um número inteiro de meses.')
  .min(1, 'Informe pelo menos 1 mês.')
  .nullable()
