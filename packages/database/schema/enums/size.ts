import { pgEnum } from 'drizzle-orm/pg-core'

export const clothingSizeEnum = pgEnum('clothing_size', [
  'XS',
  'S',
  'M',
  'G/L',
  'XG',
  'XL',
  'XXG',
  'XXL',
])
