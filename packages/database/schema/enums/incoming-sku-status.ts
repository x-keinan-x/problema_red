import { pgEnum } from 'drizzle-orm/pg-core'

export const incomingSkuStatusEnum = pgEnum('incoming_sku_status', ['DETERMINED', 'UNDETERMINED'])
