import { pgEnum } from 'drizzle-orm/pg-core'

export const socialOrganizationResolutionNumberEnum = pgEnum('social_organization_resolution_number', [
  'SPONSORED',
  'NUMBER_151'
])
