import { pgEnum } from 'drizzle-orm/pg-core'

export const ageSegmentEnum = pgEnum('age_segment', [
  'FROM_0_TO_2_YEARS',
  'FROM_3_TO_5_YEARS',
  'FROM_6_TO_13_YEARS',
  'FROM_14_TO_17_YEARS',
  'FROM_18_TO_29_YEARS',
  'FROM_30_TO_59_YEARS',
  'FROM_60_YEARS_AND_ABOVE',
])
