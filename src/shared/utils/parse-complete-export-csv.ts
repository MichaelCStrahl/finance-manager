import {
  COMPLETE_EXPORT_CSV_COLUMNS,
  type CompleteExportCsvInput,
} from '@/src/shared/utils/build-complete-export-csv'
import { parseOccurrenceAmountOverrides } from '@/src/shared/utils/parse-occurrence-amount-overrides'

type CsvColumn = (typeof COMPLETE_EXPORT_CSV_COLUMNS)[number]

type ParsedCsvRow = Partial<Record<CsvColumn, string>> & {
  entity: string
}

function stripBom(text: string): string {
  if (text.charCodeAt(0) === 0xfeff) {
    return text.slice(1)
  }

  return text
}

/**
 * Splits one CSV line into cells (RFC 4180 quotes).
 *
 * TODO: flatten the quoted-cell state machine (nested ifs) into small helpers
 * (e.g. readQuotedCell / appendEscapedQuote) for easier reading.
 */
export function splitCsvLine(line: string): string[] {
  const cells: string[] = []
  let current = ''
  let inQuotes = false
  let index = 0

  while (index < line.length) {
    const char = line[index]

    if (inQuotes) {
      if (char === '"') {
        const next = line[index + 1]

        if (next === '"') {
          current += '"'
          index += 2
          continue
        }

        inQuotes = false
        index += 1
        continue
      }

      current += char
      index += 1
      continue
    }

    if (char === '"') {
      inQuotes = true
      index += 1
      continue
    }

    if (char === ',') {
      cells.push(current)
      current = ''
      index += 1
      continue
    }

    current += char
    index += 1
  }

  cells.push(current)

  return cells
}

// TODO: rewrite with early returns (avoid nested if for formula-prefix unescape).
function unescapeCsvCell(value: string): string {
  if (value.startsWith("'") && value.length > 1) {
    const next = value[1]

    if (next === '=' || next === '+' || next === '-' || next === '@') {
      return value.slice(1)
    }
  }

  return value
}

function parseOptionalInteger(value: string | undefined): number | null {
  if (value == null || value.trim() === '') {
    return null
  }

  const parsed = Number(value)

  if (!Number.isInteger(parsed)) {
    throw new Error('Invalid integer in CSV backup.')
  }

  return parsed
}

function parseRequiredInteger(value: string | undefined): number {
  const parsed = parseOptionalInteger(value)

  if (parsed == null) {
    throw new Error('Missing required integer in CSV backup.')
  }

  return parsed
}

function parseBoolean(value: string | undefined): boolean {
  if (value === 'true') {
    return true
  }

  if (value === 'false') {
    return false
  }

  throw new Error('Invalid boolean in CSV backup.')
}

function parseRecurrenceType(value: string | undefined): RecurrenceType {
  if (value === 'once' || value === 'fixed' || value === 'indefinite') {
    return value
  }

  throw new Error('Invalid recurrence type in CSV backup.')
}

function requireText(
  value: string | undefined,
  fieldName: string,
): string {
  if (value == null || value.trim() === '') {
    throw new Error(`Missing ${fieldName} in CSV backup.`)
  }

  return value
}

function toNullableText(value: string | undefined): string | null {
  if (value == null || value === '') {
    return null
  }

  return value
}

/**
 * Parses a CSV produced by buildCompleteExportCsv.
 * Invalid header / rows throw without mutating the database.
 */
export function parseCompleteExportCsv(rawText: string): CompleteExportCsvInput {
  const text = stripBom(rawText).replace(/\r\n/g, '\n').replace(/\r/g, '\n')
  const lines = text
    .split('\n')
    .map((line) => line.trimEnd())
    .filter((line) => line.length > 0)

  if (lines.length === 0) {
    throw new Error('CSV backup is empty.')
  }

  const headerCells = splitCsvLine(lines[0]).map(unescapeCsvCell)
  const expectedHeader = COMPLETE_EXPORT_CSV_COLUMNS.join(',')

  if (headerCells.join(',') !== expectedHeader) {
    throw new Error('CSV backup header does not match the app export format.')
  }

  const categories: Category[] = []
  const tags: Tag[] = []
  const paymentMethods: PaymentMethod[] = []
  const incomes: Income[] = []
  const expenses: Expense[] = []
  const expenseTags: ExpenseTag[] = []

  for (let lineIndex = 1; lineIndex < lines.length; lineIndex += 1) {
    const cells = splitCsvLine(lines[lineIndex]).map(unescapeCsvCell)

    if (cells.length !== COMPLETE_EXPORT_CSV_COLUMNS.length) {
      throw new Error(`CSV backup row ${lineIndex + 1} has the wrong column count.`)
    }

    const row = { entity: cells[0] } as ParsedCsvRow

    for (let columnIndex = 1; columnIndex < COMPLETE_EXPORT_CSV_COLUMNS.length; columnIndex += 1) {
      row[COMPLETE_EXPORT_CSV_COLUMNS[columnIndex]] = cells[columnIndex]
    }

    if (row.entity === 'category') {
      categories.push({
        id: requireText(row.id, 'category id'),
        name: requireText(row.name, 'category name'),
        color: toNullableText(row.color),
        isSystem: parseBoolean(row.isSystem),
        createdAt: requireText(row.createdAt, 'category createdAt'),
        updatedAt: requireText(row.updatedAt, 'category updatedAt'),
      })
      continue
    }

    if (row.entity === 'tag') {
      tags.push({
        id: requireText(row.id, 'tag id'),
        name: requireText(row.name, 'tag name'),
        isSystem: parseBoolean(row.isSystem),
        createdAt: requireText(row.createdAt, 'tag createdAt'),
        updatedAt: requireText(row.updatedAt, 'tag updatedAt'),
      })
      continue
    }

    if (row.entity === 'payment_method') {
      paymentMethods.push({
        id: requireText(row.id, 'payment method id'),
        name: requireText(row.name, 'payment method name'),
        slug: requireText(row.slug, 'payment method slug'),
        isSystem: parseBoolean(row.isSystem),
        createdAt: requireText(row.createdAt, 'payment method createdAt'),
        updatedAt: requireText(row.updatedAt, 'payment method updatedAt'),
      })
      continue
    }

    if (row.entity === 'income') {
      incomes.push({
        id: requireText(row.id, 'income id'),
        name: requireText(row.name, 'income name'),
        amountCents: parseRequiredInteger(row.amountCents),
        occurredOn: requireText(row.occurredOn, 'income occurredOn'),
        recurrenceType: parseRecurrenceType(row.recurrenceType),
        recurrenceMonths: parseOptionalInteger(row.recurrenceMonths),
        comment: toNullableText(row.comment),
        occurrenceAmountOverrides: parseOccurrenceAmountOverrides(
          toNullableText(row.occurrenceAmountOverrides),
        ),
        createdAt: requireText(row.createdAt, 'income createdAt'),
        updatedAt: requireText(row.updatedAt, 'income updatedAt'),
      })
      continue
    }

    if (row.entity === 'expense') {
      // TODO: prefer if/return over ternary when splitting tagIds.
      const tagIds =
        row.tagIds == null || row.tagIds === ''
          ? []
          : row.tagIds.split('|').filter((tagId) => tagId.length > 0)

      expenses.push({
        id: requireText(row.id, 'expense id'),
        name: requireText(row.name, 'expense name'),
        amountCents: parseRequiredInteger(row.amountCents),
        occurredOn: requireText(row.occurredOn, 'expense occurredOn'),
        recurrenceType: parseRecurrenceType(row.recurrenceType),
        recurrenceMonths: parseOptionalInteger(row.recurrenceMonths),
        categoryId: requireText(row.categoryId, 'expense categoryId'),
        paymentMethodId: requireText(
          row.paymentMethodId,
          'expense paymentMethodId',
        ),
        comment: toNullableText(row.comment),
        occurrenceAmountOverrides: parseOccurrenceAmountOverrides(
          toNullableText(row.occurrenceAmountOverrides),
        ),
        tagIds,
        createdAt: requireText(row.createdAt, 'expense createdAt'),
        updatedAt: requireText(row.updatedAt, 'expense updatedAt'),
      })
      continue
    }

    if (row.entity === 'expense_tag') {
      expenseTags.push({
        expenseId: requireText(row.expenseId, 'expense_tag expenseId'),
        tagId: requireText(row.tagId, 'expense_tag tagId'),
      })
      continue
    }

    throw new Error(`Unknown entity "${row.entity}" in CSV backup.`)
  }

  return {
    categories,
    tags,
    paymentMethods,
    incomes,
    expenses,
    expenseTags,
  }
}
