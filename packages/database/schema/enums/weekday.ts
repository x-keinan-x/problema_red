import { pgEnum } from 'drizzle-orm/pg-core'

export const weekdayEnum = pgEnum('weekday', [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
])
