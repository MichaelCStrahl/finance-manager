import { amountForMonth } from '@/src/domain/amount-for-month'

import type {
  HomeEntry,
  HomeExpenseEntry,
} from '@/src/presentation/home/home.types'

export type HomeCategoryBreakdownItem = {
  categoryId: string
  categoryName: string
  totalCents: number
  percent: number
  entryCount: number
  entries: HomeExpenseEntry[]
}

const UNKNOWN_CATEGORY_NAME = 'Categoria desconhecida'

type CategoryAccumulator = {
  categoryId: string
  categoryName: string
  totalCents: number
  entries: HomeExpenseEntry[]
}

export function toHomeCategoryBreakdown(
  entries: HomeEntry[],
  categories: Category[],
  yearMonth: string,
): HomeCategoryBreakdownItem[] {
  const categoryNamesById = new Map(
    categories.map((category) => [category.id, category.name]),
  )
  const groupsByCategoryId = new Map<string, CategoryAccumulator>()
  let totalExpenseCents = 0

  for (const entry of entries) {
    if (entry.kind !== 'expense') {
      continue
    }

    const monthAmountCents = amountForMonth(entry, yearMonth)

    if (monthAmountCents <= 0) {
      continue
    }

    totalExpenseCents += monthAmountCents

    const existingGroup = groupsByCategoryId.get(entry.categoryId)

    if (existingGroup != null) {
      existingGroup.totalCents += monthAmountCents
      existingGroup.entries.push(entry)
      continue
    }

    const categoryName =
      categoryNamesById.get(entry.categoryId) ?? UNKNOWN_CATEGORY_NAME

    groupsByCategoryId.set(entry.categoryId, {
      categoryId: entry.categoryId,
      categoryName,
      totalCents: monthAmountCents,
      entries: [entry],
    })
  }

  const breakdown: HomeCategoryBreakdownItem[] = []

  for (const group of groupsByCategoryId.values()) {
    breakdown.push({
      categoryId: group.categoryId,
      categoryName: group.categoryName,
      totalCents: group.totalCents,
      percent: resolveCategoryPercent(group.totalCents, totalExpenseCents),
      entryCount: group.entries.length,
      entries: sortEntriesByOccurredOnDesc(group.entries),
    })
  }

  return breakdown.sort((left, right) => {
    if (right.totalCents !== left.totalCents) {
      return right.totalCents - left.totalCents
    }

    return left.categoryName.localeCompare(right.categoryName, 'pt-BR')
  })
}

function resolveCategoryPercent(
  categoryTotalCents: number,
  totalExpenseCents: number,
): number {
  if (totalExpenseCents <= 0) {
    return 0
  }

  return Math.round((categoryTotalCents / totalExpenseCents) * 100)
}

function sortEntriesByOccurredOnDesc(
  entries: HomeExpenseEntry[],
): HomeExpenseEntry[] {
  return [...entries].sort((left, right) =>
    right.occurredOn.localeCompare(left.occurredOn),
  )
}
