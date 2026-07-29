export {
  createDb,
  DATABASE_NAME,
  type DrizzleDb,
} from '@/src/infra/database/drizzle/client'

export { runSeeds } from '@/src/infra/database/drizzle/seeds'
export { bootstrapDatabase } from '@/src/infra/database/drizzle/bootstrap'

export { SYSTEM_TAG_SEEDS } from '@/src/infra/database/drizzle/seeds/tags'
export { SYSTEM_CATEGORY_SEEDS } from '@/src/infra/database/drizzle/seeds/categories'
export { SYSTEM_PAYMENT_METHOD_SEEDS } from '@/src/infra/database/drizzle/seeds/payment-methods'
