import { pgEnum } from 'drizzle-orm/pg-core'

export const offerorCertificateStatusEnum = pgEnum('offeror_certificate_status', [
  'PENDING',
  'SENT',
])
