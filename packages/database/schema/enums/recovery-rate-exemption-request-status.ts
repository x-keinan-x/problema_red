import { pgEnum } from 'drizzle-orm/pg-core'

export const recoveryRateExemptionRequestStatusEnum = pgEnum('recovery_rate_exemption_request_status', [
  'PENDING',
  'APPROVED',
  'REJECTED',
])
