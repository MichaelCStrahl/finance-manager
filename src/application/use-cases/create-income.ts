import { IncomesRepository } from '@/src/application/repositories/incomes-repository'
import { normalizeOccurrenceAmountOverrides } from '@/src/domain/normalize-occurrence-amount-overrides'

export interface CreateIncomeUseCaseRequest {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  comment?: string | null
  occurrenceAmountOverrides?: OccurrenceAmountOverrides | null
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
      occurrenceAmountOverrides: normalizeOccurrenceAmountOverrides(
        recurrenceType,
        occurrenceAmountOverrides,
      ),
    })

    return { income }
  }
}
