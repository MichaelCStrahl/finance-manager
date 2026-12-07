import { escapeCsvCell } from '@/src/shared/utils/escape-csv-cell'
import { serializeOccurrenceAmountOverrides } from '@/src/shared/utils/serialize-occurrence-amount-overrides'

export type CompleteExportCsvInput = {
  categories: Category[]
  tags: Tag[]
  paymentMethods: PaymentMethod[]
  incomes: Income[]
  expenses: Expense[]
  expenseTags: ExpenseTag[]
}

export const COMPLETE_EXPORT_CSV_COLUMNS = [
  'entity',
  'id',
  'name',
  'amountCents',
  'occurredOn',
  'recurrenceType',
  'recurrenceMonths',
  'comment',
  'occurrenceAmountOverrides',
  'categoryId',
  'paymentMethodId',
  'tagIds',
  'color',
  'isSystem',
  'slug',
  'expenseId',
  'tagId',
  'createdAt',
  'updatedAt',
] as const

type CsvColumn = (typeof COMPLETE_EXPORT_CSV_COLUMNS)[number]

type CsvCellValue = string | number | boolean | null | undefined

/** Sparse row: only the fields that exist for that entity. */
type CsvRow = Partial<Record<CsvColumn, CsvCellValue>> & {
  entity: string
}

function formatCsvCell(value: CsvCellValue): string {
  if (value == null) {
    return ''
  }

  return escapeCsvCell(String(value))
}

function formatCsvRow(row: CsvRow): string {
  return COMPLETE_EXPORT_CSV_COLUMNS.map((column) =>
    formatCsvCell(row[column]),
  ).join(',')
}

function toCategoryCsvRow(category: Category): CsvRow {
  return {
    entity: 'category',
    id: category.id,
    name: category.name,
    color: category.color,
    isSystem: category.isSystem,
    createdAt: category.createdAt,
    updatedAt: category.updatedAt,
  }
}

function toTagCsvRow(tag: Tag): CsvRow {
  return {
    entity: 'tag',
    id: tag.id,
    name: tag.name,
    isSystem: tag.isSystem,
    createdAt: tag.createdAt,
    updatedAt: tag.updatedAt,
  }
}

function toPaymentMethodCsvRow(paymentMethod: PaymentMethod): CsvRow {
  return {
    entity: 'payment_method',
    id: paymentMethod.id,
    name: paymentMethod.name,
    isSystem: paymentMethod.isSystem,
    slug: paymentMethod.slug,
    createdAt: paymentMethod.createdAt,
    updatedAt: paymentMethod.updatedAt,
  }
}

function toIncomeCsvRow(income: Income): CsvRow {
  return {
    entity: 'income',
    id: income.id,
    name: income.name,
    amountCents: income.amountCents,
    occurredOn: income.occurredOn,
    recurrenceType: income.recurrenceType,
    recurrenceMonths: income.recurrenceMonths,
    comment: income.comment,
    occurrenceAmountOverrides: serializeOccurrenceAmountOverrides(
      income.occurrenceAmountOverrides,
    ),
    createdAt: income.createdAt,
    updatedAt: income.updatedAt,
  }
}

function toExpenseCsvRow(expense: Expense): CsvRow {
  return {
    entity: 'expense',
    id: expense.id,
    name: expense.name,
    amountCents: expense.amountCents,
    occurredOn: expense.occurredOn,
    recurrenceType: expense.recurrenceType,
    recurrenceMonths: expense.recurrenceMonths,
    comment: expense.comment,
    occurrenceAmountOverrides: serializeOccurrenceAmountOverrides(
      expense.occurrenceAmountOverrides,
    ),
    categoryId: expense.categoryId,
    paymentMethodId: expense.paymentMethodId,
    tagIds: expense.tagIds.join('|'),
    createdAt: expense.createdAt,
    updatedAt: expense.updatedAt,
  }
}

function toExpenseTagCsvRow(expenseTag: ExpenseTag): CsvRow {
  return {
    entity: 'expense_tag',
    expenseId: expenseTag.expenseId,
    tagId: expenseTag.tagId,
  }
}

/**
 * Builds a single UTF-8 CSV (with BOM) covering all domain entities.
 * Monetary values stay in cents.
 */
export function buildCompleteExportCsv(input: CompleteExportCsvInput): string {
  const rows: CsvRow[] = [
    ...input.categories.map(toCategoryCsvRow),
    ...input.tags.map(toTagCsvRow),
    ...input.paymentMethods.map(toPaymentMethodCsvRow),
    ...input.incomes.map(toIncomeCsvRow),
    ...input.expenses.map(toExpenseCsvRow),
    ...input.expenseTags.map(toExpenseTagCsvRow),
  ]

  const header = COMPLETE_EXPORT_CSV_COLUMNS.join(',')
  const body = rows.map(formatCsvRow)
  const lines = [header, ...body]

  return `\uFEFF${lines.join('\r\n')}\r\n`
}
