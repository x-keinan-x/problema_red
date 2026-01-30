import { pgEnum } from 'drizzle-orm/pg-core'

export const priorityEnum = pgEnum('priority', [
  'VERY_HIGH',
  'HIGH',
  'NORMAL',
  'LOW',
  'VERY_LOW',
])
