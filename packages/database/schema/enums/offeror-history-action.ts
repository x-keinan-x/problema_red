import { pgEnum } from 'drizzle-orm/pg-core'

export const offerorHistoryActionEnum = pgEnum('offeror_history_action', [
  'CREATE',
  'UPDATE',
  'STATUS_CHANGE',
  'COMMENT',
])
