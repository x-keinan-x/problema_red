import { pgEnum } from 'drizzle-orm/pg-core'

export const distributionChannelEnum = pgEnum('distribution_channel', [
  'SAN_BERNARDO_WAREHOUSE',
  'SOCIAL_PANTRY',
  'EMERGENCY',
  'RDT',
])
