import { pgEnum } from 'drizzle-orm/pg-core'

export const offerorDeliveryFrequencyEnum = pgEnum('offeror_delivery_frequency', [
  'OCCASIONAL',
  'SEASONAL',
  'REGULAR',
  'UNIQUE',
])
