import { pgEnum } from 'drizzle-orm/pg-core'

export const beneficiariesRangeEnum = pgEnum('beneficiaries_range', [
  'R1_24',
  'R25_60',
  'R61_100',
  'R101_150',
  'R151_250',
  'R251_400',
  'R401_1000',
  'R1001_2000',
  'R2001_5000',
  'R5001_PLUS',
])