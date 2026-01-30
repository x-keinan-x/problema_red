import { pgEnum } from 'drizzle-orm/pg-core'

export const itemsGroupStatusEnum = pgEnum('items_group_status', [
  'CREATED',
  'PRE_ASSIGNED',
  'ASSIGNED',
  'DELIVERED',
  'CANCELED',
])
