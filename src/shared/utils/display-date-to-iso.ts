import { format, isValid, parse } from 'date-fns'

/** Parses a pt-BR date (dd/MM/yyyy or 8 digits) into yyyy-MM-dd. */
export function displayDateToIso(value: string): string | null {
  const digits = value.replace(/\D/g, '')

  if (digits.length !== 8) {
    return null
  }

  const display = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4, 8)}`
  const parsed = parse(display, 'dd/MM/yyyy', new Date())

  if (!isValid(parsed)) {
    return null
  }

  return format(parsed, 'yyyy-MM-dd')
}
