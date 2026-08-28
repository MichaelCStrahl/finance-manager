import type { AppSelectOption } from '@/src/shared/components/app-select-field/app-select-field'

type ToSelectOptionsParams = {
  deleteSystemItems?: boolean
}

/** Maps domain items with id/name into AppSelect options. */
export function toSelectOptions(
  items: Array<{ id: string; name: string; isSystem?: boolean }>,
  params: ToSelectOptionsParams = {},
): AppSelectOption[] {
  return items.map((item) => {
    if (params.deleteSystemItems === true) {
      return {
        value: item.id,
        label: item.name,
        canDelete: true,
      }
    }

    return {
      value: item.id,
      label: item.name,
      canDelete: item.isSystem !== true,
    }
  })
}
