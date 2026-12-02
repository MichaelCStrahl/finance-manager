/**
 * Resolves tag ids to names, keeping the expense tag order and skipping unknown ids.
 */
export function resolveHomeExpenseTagNames(
  tagIds: string[],
  tagsById: Map<string, string>,
): string[] {
  const names: string[] = []

  for (const tagId of tagIds) {
    const name = tagsById.get(tagId)

    if (name == null) {
      continue
    }

    names.push(name)
  }

  return names
}
