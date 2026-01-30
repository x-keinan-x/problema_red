import { pgEnum } from 'drizzle-orm/pg-core'

export const requiresSelectionItemStatusEnum = pgEnum('requires_selection_item_status', [
  'PENDING',
  'IN_PROGRESS',
  'COMPLETED',
])
