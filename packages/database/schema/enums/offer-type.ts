import { pgEnum } from 'drizzle-orm/pg-core'

export const offerTypeEnum = pgEnum('offer_type', [
  'MANUAL',
  'AUTOMATIC',
])
