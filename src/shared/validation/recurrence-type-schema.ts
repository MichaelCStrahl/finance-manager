import { z } from 'zod'

export const recurrenceTypeSchema = z.enum(['once', 'fixed', 'indefinite'], {
  message: 'Selecione a recorrência.',
})
