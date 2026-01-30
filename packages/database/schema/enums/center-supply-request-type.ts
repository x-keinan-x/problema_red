import { pgEnum } from 'drizzle-orm/pg-core'

export const centerSupplyRequestTypeEnum = pgEnum('center_supply_request_type', [
  'FOOD',
  'NON_FOOD',
])
