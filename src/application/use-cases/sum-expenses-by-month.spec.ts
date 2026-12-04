import { SumExpensesByMonthUseCase } from '@/src/application/use-cases/sum-expenses-by-month'
import { InMemoryExpensesRepository } from '@/test/repositories/in-memory-expenses-repository'
import { InMemoryExpensesTagsRepository } from '@/test/repositories/in-memory-expenses-tags-repository'

let inMemoryExpensesTagsRepository: InMemoryExpensesTagsRepository
let inMemoryExpensesRepository: InMemoryExpensesRepository
let sut: SumExpensesByMonthUseCase

describe('Sum Expenses By Month Use Case', () => {
  beforeEach(() => {
    inMemoryExpensesTagsRepository = new InMemoryExpensesTagsRepository()
    inMemoryExpensesRepository = new InMemoryExpensesRepository(
      inMemoryExpensesTagsRepository,
    )
    sut = new SumExpensesByMonthUseCase(inMemoryExpensesRepository)
  })

  it('should sum expenses active in the given month', async () => {
    await inMemoryExpensesRepository.create({
      name: 'Uber',
      amountCents: 5000,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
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

    expect(result.totalCents).toBe(155000)
  })

  it('should return zero when there are no expenses in the month', async () => {
    await inMemoryExpensesRepository.create({
      name: 'Outro mês',
      amountCents: 2000,
      occurredOn: '2026-06-01',
      recurrenceType: 'once',
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
    })

    const result = await sut.execute({ yearMonth: '2026-07' })

    expect(result.totalCents).toBe(0)
  })

  it('should sum fixed expenses by installment amount for the month', async () => {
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
    const august = await sut.execute({ yearMonth: '2026-08' })
    const september = await sut.execute({ yearMonth: '2026-09' })

    expect(july.totalCents).toBe(3333)
    expect(august.totalCents).toBe(3333)
    expect(september.totalCents).toBe(3334)
    expect(
      july.totalCents + august.totalCents + september.totalCents,
    ).toBe(10000)
  })

  it('should use occurrence overrides when summing fixed expenses', async () => {
    await inMemoryExpensesRepository.create({
      name: 'Compra 3x',
      amountCents: 3333,
      occurredOn: '2026-07-01',
      recurrenceType: 'fixed',
      recurrenceMonths: 3,
      occurrenceAmountOverrides: { '2026-08': 3400, '2026-09': 3334 },
      categoryId: 'category-1',
      paymentMethodId: 'payment-1',
    })

    const august = await sut.execute({ yearMonth: '2026-08' })

    expect(august.totalCents).toBe(3400)
  })
})
