import { pgEnum } from 'drizzle-orm/pg-core'

export const rdtOfferStatusEnum = pgEnum('rdt_offer_status', [
  'PENDING',
  'ACCEPTED',
  'ASSIGNED',
  'READY_FOR_PICKUP',
  'PICKED_UP',
  'CANCELLED',
])
