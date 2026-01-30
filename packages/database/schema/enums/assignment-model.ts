import { pgEnum } from 'drizzle-orm/pg-core'

export const assignmentModelEnum = pgEnum('assignment_model', [
  'PER_BENEFICIARY',
  'PER_CENTER',
])