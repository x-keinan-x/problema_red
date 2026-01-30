import { pgEnum } from 'drizzle-orm/pg-core'

export const socialOrganizationRequestStatusEnum = pgEnum('social_organization_request_status', [
  'SENT',
  'PRE_APPROVED',
  'DOCUMENTATION',
  'APPROVED',
  'REJECTED',
  'INACTIVE'
])
