import { pgEnum } from 'drizzle-orm/pg-core'

export const offerorStatusEnum = pgEnum('offeror_status', [
  'ACTIVE',
  'INACTIVE',
  'PENDING_APPROVAL',
])
