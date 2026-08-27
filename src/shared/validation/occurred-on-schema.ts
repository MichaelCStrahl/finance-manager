import { z } from 'zod'
import { isValid, parseISO } from 'date-fns'

export const occurredOnSchema = z
  .string({ message: 'Informe a data.' })
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Informe uma data válida.')
  .refine((value) => isValid(parseISO(value)), 'Informe uma data válida.')
