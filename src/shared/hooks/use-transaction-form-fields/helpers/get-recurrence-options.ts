import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

export function getRecurrenceOptions(): AppSelectOption<RecurrenceType>[] {
  return [
    { value: 'once', label: 'Pontual' },
    { value: 'fixed', label: 'Personalizado' },
    { value: 'indefinite', label: 'Indeterminada' },
  ]
}
