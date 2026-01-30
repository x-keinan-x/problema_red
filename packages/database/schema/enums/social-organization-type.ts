import { pgEnum } from 'drizzle-orm/pg-core'

export const socialOrganizationTypeEnum = pgEnum('social_organization_type', [
  'SOCIAL_PANTRY',
  'NORMAL'
])
