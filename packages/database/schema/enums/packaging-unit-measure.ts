import { pgEnum } from 'drizzle-orm/pg-core'

export const packagingUnitMeasureEnum = pgEnum('packaging_unit_measure', [
  'TRAY',
  'BIN',
  'BAG',
  'BOX',
  'KILOS',
  'NET',
  'PACK',
  'UNIT',
])
