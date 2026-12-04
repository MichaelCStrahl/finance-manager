import { z } from 'zod'

/** Input and output stay `Record | null` so zodResolver matches useForm values. */
export const occurrenceAmountOverridesSchema = z
  .record(z.string(), z.number().int().positive())
  .nullable()
