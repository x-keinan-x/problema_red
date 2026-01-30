import { pgEnum } from 'drizzle-orm/pg-core'

export const socialOrganizationDisabledReasonEnum = pgEnum('social_organization_disabled_reason', [
  'COVID_SUSPENDED',
  'CLOSED',
  'VACATION_CLOSED',
  'INACTIVE',
  'PERMANENTLY_INACTIVE',
  'NON_MEMBER',
  'SUSPENDED',
  'PERMANENTLY_SUSPENDED'
])
