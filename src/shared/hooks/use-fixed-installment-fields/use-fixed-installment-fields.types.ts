import type { InstallmentScheduleItem } from '@/src/domain/build-installment-schedule'

export type FixedInstallmentFieldsViewModel = {
  showMainAmountField: boolean
  parcelAmountLabel: string | null
  parcelAmountCents: number | null
  monthAmountLabel: string | null
  monthAmountCents: number | null
  installmentPreview: string | null
  isCustomizingInstallments: boolean
  showCustomizeInstallments: boolean
  customizeToggleLabel: string
  installmentSchedule: InstallmentScheduleItem[]
  onChangeParcelAmountCents: (cents: number) => void
  onChangeMonthAmountCents: (cents: number) => void
  onToggleCustomizeInstallments: () => void
  onChangeInstallmentAmount: (index: number, cents: number) => void
}
