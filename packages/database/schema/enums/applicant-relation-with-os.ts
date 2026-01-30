import { pgEnum } from 'drizzle-orm/pg-core'

export const applicantRelationWithOSEnum = pgEnum('applicant_relation_with_os', [
  'DIRECTORY_MEMBER',
  'BENEFICIARY',
  'VOLUNTEER',
  'EXTERNAL'
])
