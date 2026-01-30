import { pgEnum } from 'drizzle-orm/pg-core'

export const socialOrganizationRequestRejectionReasonEnum = pgEnum('social_organization_request_rejection_reason', [
  'INCOMPLETE_DOCUMENTS',
  'INCORRECT_INFORMATION',
  'DOES_NOT_MEET_REQUIREMENTS',
  'INCONSISTENT_DATA',
  'EXPIRED_DOCUMENTATION',
  'OTHER',
])
