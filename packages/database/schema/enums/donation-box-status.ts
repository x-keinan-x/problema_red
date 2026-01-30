import { pgEnum } from 'drizzle-orm/pg-core'

export const donationBoxStatusEnum = pgEnum('donation_box_status', [
  'CANCELLED',
  'PENDING_PROCESSING',
  'PROCESSING',
  'PROCESSED',
  'OFFERED',
  'ASSIGNED',
  'PENDING_ASSOCIATION',
  'WITHDRAWN',
  'ASSOCIATED',
  'NOT_RECEIVED',
])
