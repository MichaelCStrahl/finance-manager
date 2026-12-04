import { resolveFixedInstallmentUiState } from '@/src/shared/hooks/use-fixed-installment-fields/helpers/resolve-fixed-installment-ui-state'

describe('resolveFixedInstallmentUiState', () => {
  it('should show the main amount field for once recurrence', () => {
    const state = resolveFixedInstallmentUiState({
      recurrenceType: 'once',
      recurrenceMonths: null,
      occurredOn: '2026-07-01',
      isEditing: false,
      yearMonth: '2026-07',
      isCustomizingInstallments: false,
    })

    expect(state.showMainAmountField).toBe(true)
    expect(state.showBaseParcelAmount).toBe(false)
    expect(state.showCustomizeInstallments).toBe(false)
    expect(state.canBuildSchedule).toBe(false)
  })

  it('should show the base parcel field when creating a fixed series', () => {
    const state = resolveFixedInstallmentUiState({
      recurrenceType: 'fixed',
      recurrenceMonths: 3,
      occurredOn: '2026-07-01',
      isEditing: false,
      yearMonth: '2026-07',
      isCustomizingInstallments: false,
    })

    expect(state.showMainAmountField).toBe(false)
    expect(state.showBaseParcelAmount).toBe(true)
    expect(state.parcelAmountLabel).toBe('Valor da parcela')
    expect(state.showMonthAmount).toBe(false)
    expect(state.showCustomizeInstallments).toBe(true)
    expect(state.customizeToggleLabel).toBe('Personalizar parcelas')
  })

  it('should show this-month parcel label when editing an active month', () => {
    const state = resolveFixedInstallmentUiState({
      recurrenceType: 'fixed',
      recurrenceMonths: 3,
      occurredOn: '2026-07-01',
      isEditing: true,
      yearMonth: '2026-08',
      isCustomizingInstallments: true,
    })

    expect(state.showBaseParcelAmount).toBe(false)
    expect(state.showMonthAmount).toBe(true)
    expect(state.monthAmountLabel).toBe('Parcela deste mês (2/3)')
    expect(state.isCustomizingInstallments).toBe(true)
    expect(state.customizeToggleLabel).toBe('Usar parcelas iguais')
  })
})
