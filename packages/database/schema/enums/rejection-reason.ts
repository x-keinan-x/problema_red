import { pgEnum } from 'drizzle-orm/pg-core'

export const rejectionReasonEnum = pgEnum('rejection_reason', [
  'ILLEGIBLE_DOCUMENT',
  'EXPIRED_DOCUMENT',
  'INCOMPLETE_DOCUMENT',
  'INCORRECT_FORMAT',
  'INFORMATION_MISMATCH',
  'OTHER',
])
