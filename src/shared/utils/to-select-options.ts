import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

export function toSelectOptions(
  items: Array<{ id: string; name: string }>,
): AppSelectOption[] {
  return items.map((item) => ({
    value: item.id,
    label: item.name,
  }))
}
