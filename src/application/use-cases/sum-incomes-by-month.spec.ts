import { SumIncomesByMonthUseCase } from '@/src/application/use-cases/sum-incomes-by-month'
import { InMemoryIncomesRepository } from '@/test/repositories/in-memory-incomes-repository'

let inMemoryIncomesRepository: InMemoryIncomesRepository
let sut: SumIncomesByMonthUseCase

describe('Sum Incomes By Month Use Case', () => {
  beforeEach(() => {
    inMemoryIncomesRepository = new InMemoryIncomesRepository()
    sut = new SumIncomesByMonthUseCase(inMemoryIncomesRepository)
  })

  it('should sum incomes active in the given month', async () => {
    await inMemoryIncomesRepository.create({
      name: 'Freela',
      amountCents: 500,
      occurredOn: '2026-07-01',
      recurrenceType: 'once',
    })

    await inMemoryIncomesRepository.create({
      name: 'Salário',
      amountCents: 1000,
      occurredOn: '2026-01-01',
      recurrenceType: 'indefinite',
    })

    const result = await sut.execute({ yearMonth: '2026-07' })

    expect(result.totalCents).toBe(1500)
  })

  it('should return zero when there are no incomes in the month', async () => {
    await inMemoryIncomesRepository.create({
      name: 'Outro mês',
      amountCents: 200,
      occurredOn: '2026-06-01',
      recurrenceType: 'once',
    })

    const result = await sut.execute({ yearMonth: '2026-07' })

    expect(result.totalCents).toBe(0)
  })

  it('should sum fixed incomes by installment amount for the month', async () => {
    await inMemoryIncomesRepository.create({
      name: 'Bônus 3x',
      amountCents: 3333,
      occurredOn: '2026-07-01',
      recurrenceType: 'fixed',
      recurrenceMonths: 3,
      occurrenceAmountOverrides: { '2026-09': 3334 },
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
})
