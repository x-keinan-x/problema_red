import { pgEnum } from 'drizzle-orm/pg-core'

export const centerStatusEnum = pgEnum('center_status', [
  'ACTIVE',
  'INACTIVE',
  'SUSPENDED'
])
