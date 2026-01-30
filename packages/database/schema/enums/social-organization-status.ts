import { pgEnum } from 'drizzle-orm/pg-core'

export const socialOrganizationStatusEnum = pgEnum('social_organization_status', [
  'ENABLED',
  'DISABLED',
  'SPONSORING',
  'PENDING_APPROVAL',
])
