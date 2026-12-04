import { TagsRepository } from '@/src/application/repositories/tags-repository'
import { ExpensesRepository } from '@/src/application/repositories/expenses-repository'
import { CategoriesRepository } from '@/src/application/repositories/categories-repository'
import { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'
import { normalizeOccurrenceAmountOverrides } from '@/src/domain/normalize-occurrence-amount-overrides'

export interface CreateExpenseUseCaseRequest {
  name: string
  amountCents: number
  occurredOn: string
  recurrenceType: RecurrenceType
  recurrenceMonths?: number | null
  categoryId: string
  paymentMethodId: string
  comment?: string | null
  occurrenceAmountOverrides?: OccurrenceAmountOverrides | null
  tagIds?: string[]
}

export interface CreateExpenseUseCaseResponse {
  expense: Expense
}

export class CreateExpenseUseCase {
  constructor(
    private tagsRepository: TagsRepository,
    private expensesRepository: ExpensesRepository,
    private categoriesRepository: CategoriesRepository,
    private paymentMethodsRepository: PaymentMethodsRepository,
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
    occurrenceAmountOverrides,
    tagIds,
  }: CreateExpenseUseCaseRequest): Promise<CreateExpenseUseCaseResponse> {
    const category = await this.categoriesRepository.findById(categoryId)

    if (!category) {
      throw new Error('Category not found.')
    }

    const paymentMethod =
      await this.paymentMethodsRepository.findById(paymentMethodId)

    if (!paymentMethod) {
      throw new Error('Payment method not found.')
    }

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
      occurrenceAmountOverrides: normalizeOccurrenceAmountOverrides(
        recurrenceType,
        occurrenceAmountOverrides,
      ),
      tagIds: uniqueTagIds,
    })

    return { expense }
  }
}
