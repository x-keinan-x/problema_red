import { pgEnum } from 'drizzle-orm/pg-core'

export const offerStatusEnum = pgEnum('offer_status', [
  'PENDING',
  'ASSIGNED',
  'ACCEPTED',
  'PRE_PICKING',
  'READY_FOR_PICKUP',
  'PICKED_UP',
  'CANCELLED',
])
