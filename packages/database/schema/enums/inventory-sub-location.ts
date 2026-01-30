import { pgEnum } from 'drizzle-orm/pg-core'

export const inventorySubLocationEnum = pgEnum('inventory_sub_locations', [
  'COLD_STORAGE',
  'DRY_1',
  'DRY_2',
  'FREEZER_1',
  'FREEZER_2',
])
