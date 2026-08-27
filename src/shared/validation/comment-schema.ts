import { z } from 'zod'

export const COMMENT_MAX_LENGTH = 500

export const commentSchema = z
  .string()
  .trim()
  .max(COMMENT_MAX_LENGTH, 'Comentário deve ter no máximo 500 caracteres.')
