import { z } from 'zod'

export const recurrenceMonthsSchema = z.number().int().min(1).nullable()
