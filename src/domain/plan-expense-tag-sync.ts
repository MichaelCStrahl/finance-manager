export type ExpenseTagSyncPlan = {
  linksToCreate: CreateExpenseTagData[]
  linksToDelete: ExpenseTag[]
}

export function planExpenseTagSync(params: {
  expenseId: string
  desiredTagIds: string[]
  currentLinks: ExpenseTag[]
}): ExpenseTagSyncPlan {
  const uniqueTagIds = [...new Set(params.desiredTagIds)]
  const currentTagIds = params.currentLinks.map((link) => link.tagId)

  const linksToCreate = uniqueTagIds
    .filter((tagId) => !currentTagIds.includes(tagId))
    .map((tagId) => ({
      expenseId: params.expenseId,
      tagId,
    }))

  const linksToDelete = params.currentLinks.filter(
    (link) => !uniqueTagIds.includes(link.tagId),
  )

  return {
    linksToCreate,
    linksToDelete,
  }
}
