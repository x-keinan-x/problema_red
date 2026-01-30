import { pgEnum } from 'drizzle-orm/pg-core'

export const storageTypeEnum = pgEnum('storage_type', [
  'DRY',
  'COLD',
])