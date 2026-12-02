import { resolveHomeExpenseTagNames } from '@/src/presentation/home/helpers/resolve-home-expense-tag-names'

describe('resolveHomeExpenseTagNames', () => {
  const tagsById = new Map([
    ['tag-1', 'Moradia'],
    ['tag-2', 'Alimentação'],
  ])

  it('returns names in the same order as the tag ids', () => {
    expect(resolveHomeExpenseTagNames(['tag-2', 'tag-1'], tagsById)).toEqual([
      'Alimentação',
      'Moradia',
    ])
  })

  it('skips unknown tag ids', () => {
    expect(resolveHomeExpenseTagNames(['tag-1', 'missing'], tagsById)).toEqual([
      'Moradia',
    ])
  })

  it('returns an empty list when there are no tag ids', () => {
    expect(resolveHomeExpenseTagNames([], tagsById)).toEqual([])
  })
})
