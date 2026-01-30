import { pgEnum } from 'drizzle-orm/pg-core'

export const entryDispatchGuideStatusEnum = pgEnum('entry_dispatch_guide_status', [
  'NULL',
  'IN_DRAFT',
  'PENDING_VALIDATION',
  'REJECTED',
  'APPROVED_AND_CLOSED',
  'REISSUED',
])
