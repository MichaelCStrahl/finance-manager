import {
  commentSchema,
  COMMENT_MAX_LENGTH,
} from '@/src/shared/validation/comment-schema'

describe('commentSchema', () => {
  it('should trim the comment', () => {
    expect(commentSchema.parse('  Pagamento extra  ')).toBe('Pagamento extra')
  })

  it('should reject a comment longer than the max length', () => {
    expect(commentSchema.safeParse('a'.repeat(COMMENT_MAX_LENGTH + 1)).success).toBe(
      false,
    )
  })
})
