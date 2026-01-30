import { pgEnum } from 'drizzle-orm/pg-core'

export const centerSupplyRequestStatusEnum = pgEnum('center_supply_request_status', [
  'PENDING',
  'ACCEPTED',
  'REJECTED',
  'FAILED',
  'READY_FOR_PICKUP',
  'PICKED_UP',
])
