import { GetMonthSummaryUseCase } from '@/src/application/use-cases/get-month-summary'
import { InMemoryIncomesRepository } from '@/test/repositories/in-memory-incomes-repository'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'

let inMemoryIncomesRepository: InMemoryIncomesRepository
let inMemoryExpensesTagsRepository: InMemoryExpensesTagsRepository
let inMemoryExpensesRepository: InMemoryExpensesRepository
let sut: GetMonthSummaryUseCase

describe('Get Month Summary Use Case', () => {
  beforeEach(() => {
    inMemoryIncomesRepository = new InMemoryIncomesRepository()
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    sut = new GetMonthSummaryUseCase(
      inMemoryIncomesRepository,
      inMemoryExpensesRepository,
    )
  })


  it('should return the month summary', async () => {
    await inMemoryIncomesRepository.create({
      name: 'Salário',
      amountCents: 500000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
    })

    await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
    })

    const result = await sut.execute({ yearMonth: '2026-07' })

    expect(result).toEqual({
      yearMonth: '2026-07',
      totalIncomeCents: 500000,
      totalExpenseCents: 150000,
      balanceCents: 350000,
    })
  })

  it('should return zero totals when the month is empty', async () => {
    const result = await sut.execute({ yearMonth: '2026-07' })

    expect(result).toEqual({
      yearMonth: '2026-07',
      totalIncomeCents: 0,
      totalExpenseCents: 0,
      balanceCents: 0,
    })
  })

  it('should return a negative balance when expenses exceed incomes', async () => {
    await inMemoryIncomesRepository.create({
      name: 'Freela',
      amountCents: 100000,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
    })

    await inMemoryExpensesRepository.create({
      name: 'Aluguel',
      amountCents: 150000,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
    })

    const result = await sut.execute({ yearMonth: '2026-07' })

    expect(result).toEqual({
      yearMonth: '2026-07',
      totalIncomeCents: 100000,
      totalExpenseCents: 150000,
      balanceCents: -50000,
    })
  })

  it('should use installment amounts for fixed recurrence in the summary', async () => {
    await inMemoryIncomesRepository.create({
      name: 'Freela',
      amountCents: 10000,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
    })

    await inMemoryExpensesRepository.create({
      name: 'Compra 3x',
      amountCents: 3333,
      occurredOn: '2026-07-01',
      recurrenceType: 'fixed',
      recurrenceMonths: 3,
      occurrenceAmountOverrides: { '2026-09': 3334 },
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
    })

    const july = await sut.execute({ yearMonth: '2026-07' })
    const september = await sut.execute({ yearMonth: '2026-09' })

    expect(july).toEqual({
      yearMonth: '2026-07',
      totalIncomeCents: 10000,
      totalExpenseCents: 3333,
      balanceCents: 6667,
    })

    expect(september).toEqual({
      yearMonth: '2026-09',
      totalIncomeCents: 0,
      totalExpenseCents: 3334,
      balanceCents: -3334,
    })
  })
})
