import { pgEnum } from 'drizzle-orm/pg-core'

export const carrierTripChargeEnum = pgEnum('carrier_trip_charge', [
  'PLASTIC_BIN',
  'PALLET',
])

