import { pgEnum } from 'drizzle-orm/pg-core'

export const donationCorrelativeTypeEnum = pgEnum('donation_correlative_type', [
  'FOOD',
  'NON_FOOD',
  'MIX',
])
