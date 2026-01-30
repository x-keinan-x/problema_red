import { pgEnum } from 'drizzle-orm/pg-core'

export const interactionTypeEnum = pgEnum('interaction_type', [
  'CALL',
  'EMAIL',
  'VISIT',
  'OTHER',
])
