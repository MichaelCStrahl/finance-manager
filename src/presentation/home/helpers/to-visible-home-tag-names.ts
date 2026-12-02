export const HOME_ENTRY_VISIBLE_TAG_LIMIT = 3

export type VisibleHomeTagNames = {
  names: string[]
  overflowCount: number
}

/**
 * Keeps the first tags visible on the card and reports how many were hidden.
 */
export function toVisibleHomeTagNames(
  tagNames: string[],
  maxVisible = HOME_ENTRY_VISIBLE_TAG_LIMIT,
): VisibleHomeTagNames {
  if (tagNames.length <= maxVisible) {
    return {
      names: tagNames,
      overflowCount: 0,
    }
  }

  return {
    names: tagNames.slice(0, maxVisible),
    overflowCount: tagNames.length - maxVisible,
  }
}
