import { pgEnum } from 'drizzle-orm/pg-core'

export const offerorStoreStatusEnum = pgEnum('offeror_store_status', [
  'ACTIVE',
  'INACTIVE',
  'POTENTIAL',
  'INDETERMINATE',
])
