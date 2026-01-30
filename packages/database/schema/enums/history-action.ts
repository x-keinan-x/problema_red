import { pgEnum } from 'drizzle-orm/pg-core'

export const historyActionEnum = pgEnum('history_action', [
  'CREATE',
  'UPDATE',
  'STATUS_CHANGE',
  'DELETE',
  'COMMENT',
])
