import { pgEnum } from 'drizzle-orm/pg-core'

export const inventoryLocationEnum = pgEnum('inventory_locations', [
  'WAREHOUSE_1',
  'WAREHOUSE_2',
  'FREEZER_3',
])
