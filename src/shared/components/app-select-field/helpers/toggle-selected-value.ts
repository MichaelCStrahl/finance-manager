export function toggleSelectedValue<T>(
  selectedValues: T[],
  nextValue: T,
): T[] {
  const alreadySelected = selectedValues.includes(nextValue)

  if (alreadySelected) {
    return selectedValues.filter((value) => value !== nextValue)
  }

  return [...selectedValues, nextValue]
}
