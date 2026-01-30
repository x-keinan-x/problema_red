import { pgEnum } from 'drizzle-orm/pg-core'

export const pickupFrequencyEnum = pgEnum('pickup_frequency', [
  'NOT_DEFINED',
  'SPORADIC',
  'WEEKLY',
  'BIWEEKLY',
  'MONTHLY',
  'ONE_TIME',
  'SEMIANNUAL',
  'ANNUAL',
  'OTHER',
])