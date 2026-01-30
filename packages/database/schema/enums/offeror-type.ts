import { pgEnum } from 'drizzle-orm/pg-core'

export const offerorTypeEnum = pgEnum('offeror_type', [
  'DONOR',
  'COMPANY',
])