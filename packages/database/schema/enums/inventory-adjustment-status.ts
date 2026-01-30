import { pgEnum } from 'drizzle-orm/pg-core'

export const inventoryAdjustmentStatusEnum = pgEnum('inventory_adjustment_status', [
  'PENDING_VALIDATION',
  'VALIDATED',
  'REJECTED',
])
