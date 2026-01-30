import { pgEnum } from 'drizzle-orm/pg-core'

export const loadTypeEnum = pgEnum('load_type', [
  'WOODEN_BIN',
  'PLASTIC_BIN',
  'PALLET',
  'OTHER',
])