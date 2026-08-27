import { z } from 'zod'

export const amountCentsSchema = z
  .number({ message: 'Informe o valor.' })
  .int('Informe um valor válido.')
  .positive('Informe um valor maior que zero.')
