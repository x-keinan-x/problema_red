import { pgEnum } from 'drizzle-orm/pg-core'

export const warehouseInventoryItemStatusEnum = pgEnum('warehouse_inventory_item_status', [
  'DRAFT',
  'ACTIVE',
  'INACTIVE',
])
