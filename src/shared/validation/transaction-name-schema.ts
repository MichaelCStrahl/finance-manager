import { z } from 'zod'

export const transactionNameSchema = z
  .string({ message: 'Informe o nome.' })
  .trim()
  .min(1, 'Informe o nome.')
