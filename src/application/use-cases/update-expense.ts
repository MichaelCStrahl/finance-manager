import { TagsRepository } from '@/src/application/repositories/tags-repository'
import { ExpensesRepository } from '@/src/application/repositories/expenses-repository'
import { CategoriesRepository } from '@/src/application/repositories/categories-repository'
import { PaymentMethodsRepository } from '@/src/application/repositories/payment-methods-repository'
import { normalizeOccurrenceAmountOverrides } from '@/src/domain/normalize-occurrence-amount-overrides'

export interface UpdateExpenseUseCaseRequest {
  id: string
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

export interface UpdateExpenseUseCaseResponse {
  expense: Expense
}

export class UpdateExpenseUseCase {
  constructor(
    private tagsRepository: TagsRepository,
    private expensesRepository: ExpensesRepository,
    private categoriesRepository: CategoriesRepository,
    private paymentMethodsRepository: PaymentMethodsRepository,
  ) { }

  async execute({
    id,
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
  }: UpdateExpenseUseCaseRequest): Promise<UpdateExpenseUseCaseResponse> {
    const existingExpense = await this.expensesRepository.findById(id)

    if (!existingExpense) {
      throw new Error('Expense not found.')
    }

    const category = await this.categoriesRepository.findById(categoryId)

    if (!category) {
      throw new Error('Category not found.')
    }

    const paymentMethod =
      await this.paymentMethodsRepository.findById(paymentMethodId)

    if (!paymentMethod) {
      throw new Error('Payment method not found.')
    }

    const uniqueTagIds =
      tagIds === undefined ? undefined : [...new Set(tagIds)]

    if (uniqueTagIds && uniqueTagIds.length > 0) {
      const tags = await this.tagsRepository.findManyByIds(uniqueTagIds)

      if (tags.length !== uniqueTagIds.length) {
        throw new Error('One or more tags were not found.')
      }
    }

    const expense = await this.expensesRepository.update(id, {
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
