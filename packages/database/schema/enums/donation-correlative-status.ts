import { pgEnum } from 'drizzle-orm/pg-core'

export const donationCorrelativeStatusEnum = pgEnum('donation_correlative_status', [
  'DRAFT',
  'INTEGRATION_PENDING',
  'PUBLISHED',
  'CANCELLED',
  'ACCEPTED',
  'PICKED_UP',
])
