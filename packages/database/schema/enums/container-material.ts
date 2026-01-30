import { pgEnum } from 'drizzle-orm/pg-core'

export const containerMaterialEnum = pgEnum('container_material', [
  'TRAY',
  'BIN',
  'MAXISACA',
  'PALLET',
  'BOX',
])
