import { pgEnum } from 'drizzle-orm/pg-core'

export const pendingDonationBoxItemStatusEnum = pgEnum('pending_donation_box_item_status', [
  'PENDING',
  'COMPLETED',
])
