import { TagsRepository } from '@/src/application/repositories/tags-repository'
import { ExpensesRepository } from '@/src/application/repositories/expenses-repository'

export interface CreateExpenseUseCaseRequest {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  categoryId: string
  paymentMethodId: string
  comment?: string | null
  tagIds?: string[]
}

export interface CreateExpenseUseCaseResponse {
  expense: Expense
}

export class CreateExpenseUseCase {
  constructor(
    private expensesRepository: ExpensesRepository,
    private tagsRepository: TagsRepository,
  ) { }

  async execute({
    name,
    amountCents,
    occurredOn,
    recurrenceType,
    recurrenceMonths,
    categoryId,
    paymentMethodId,
    comment,
    tagIds,
  }: CreateExpenseUseCaseRequest): Promise<CreateExpenseUseCaseResponse> {
    // TODO: validar se categoryId existe (categoryRepository)
    // TODO: validar se paymentMethodId existe (paymentMethodRepository)

    // remove duplicates and empty strings from tagIds
    const uniqueTagIds = [...new Set(tagIds ?? [])]

    if (uniqueTagIds.length > 0) {
      const tags = await this.tagsRepository.findManyByIds(uniqueTagIds)

      if (tags.length !== uniqueTagIds.length) {
        throw new Error('One or more tags were not found.')
      }
    }

    const expense = await this.expensesRepository.create({
      name,
      amountCents,
      occurredOn,
      recurrenceType,
      recurrenceMonths,
      categoryId,
      paymentMethodId,
      comment,
      tagIds: uniqueTagIds,
    })

    return { expense }
  }
}
