import { pgEnum } from 'drizzle-orm/pg-core'

export const carrierTripTypeEnum = pgEnum('carrier_trip_type', [
  'COLD',
  'DRY',
  'FROZEN',
])
