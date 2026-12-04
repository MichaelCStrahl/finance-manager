import { IncomesRepository } from '@/src/application/repositories/incomes-repository'

export interface CreateIncomeUseCaseRequest {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  comment?: string | null
  occurrenceAmountOverrides?: Record<string, number> | null
}

export interface CreateIncomeUseCaseResponse {
  income: Income
}

export class CreateIncomeUseCase {
  constructor(private incomesRepository: IncomesRepository) {}

  async execute({
    name,
    amountCents,
    occurredOn,
    recurrenceType,
    recurrenceMonths,
    comment,
    occurrenceAmountOverrides,
  }: CreateIncomeUseCaseRequest): Promise<CreateIncomeUseCaseResponse> {
    const income = await this.incomesRepository.create({
      name,
      amountCents,
      occurredOn,
      recurrenceType,
      recurrenceMonths,
      comment,
      occurrenceAmountOverrides:
        recurrenceType === 'fixed' ? (occurrenceAmountOverrides ?? null) : null,
    })

    return { income }
  }
}
