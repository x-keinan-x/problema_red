import { pgEnum } from 'drizzle-orm/pg-core'

export const entryDispatchGuideItemStatusEnum = pgEnum('entry_dispatch_guide_item_status', [
  'NO_SELECTION_REQUIRED',
  'REQUIRES_SELECTION',
  'SELECTION_COMPLETED',
])
