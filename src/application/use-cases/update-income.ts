import { IncomesRepository } from '@/src/application/repositories/incomes-repository'

export interface UpdateIncomeUseCaseRequest {
  id: string
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  comment?: string | null
  occurrenceAmountOverrides?: Record<string, number> | null
}

export interface UpdateIncomeUseCaseResponse {
  income: Income
}

export class UpdateIncomeUseCase {
  constructor(private incomesRepository: IncomesRepository) { }

  async execute({
    id,
    name,
    amountCents,
    occurredOn,
    recurrenceType,
    recurrenceMonths,
    comment,
    occurrenceAmountOverrides,
  }: UpdateIncomeUseCaseRequest): Promise<UpdateIncomeUseCaseResponse> {
    const existingIncome = await this.incomesRepository.findById(id)

    if (!existingIncome) {
      throw new Error('Income not found.')
    }

    const income = await this.incomesRepository.update(id, {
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
