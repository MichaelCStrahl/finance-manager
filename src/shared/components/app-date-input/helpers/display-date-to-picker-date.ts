import { isValid, parse } from 'date-fns'

/** Parses a masked pt-BR date into a local Date for the native picker. */
export function displayDateToPickerDate(
  value: string,
  fallback: Date = new Date(),
): Date {
  const digits = value.replace(/\D/g, '')

  if (digits.length !== 8) {
    return fallback
  }

  const display = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`
  const parsed = parse(display, 'dd/MM/yyyy', new Date())

  if (!isValid(parsed)) {
    return fallback
  }

  return parsed
}
