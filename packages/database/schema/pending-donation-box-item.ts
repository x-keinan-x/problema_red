import { PendingDonationBoxItemStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  timestamp,
  serial,
  integer,
  text,
  doublePrecision,
  varchar,
} from 'drizzle-orm/pg-core'

import { donationBoxTable } from './donation-box'
import { pendingDonationBoxItemStatusEnum } from './enums'
import { incomingSkuTable } from './incoming-skus'

export const pendingDonationBoxItemTable = pgTable('pending_donation_box_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  offerorSkuCode: varchar('offeror_sku_code').notNull(),
  incomingSkuId: uuid('incoming_sku_id')
    .notNull()
    .references(() => incomingSkuTable.id),
  donationBoxId: uuid('donation_box_id')
    .notNull()
    .references(() => donationBoxTable.id),
  quantity: integer('quantity').notNull(),
  unitPrice: doublePrecision('unit_price').notNull(),
  status: pendingDonationBoxItemStatusEnum('status')
    .notNull()
    .default(PendingDonationBoxItemStatus.PENDING),
  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updated_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date().toISOString()),
  deletedAt: timestamp('deleted_at', {
    withTimezone: true,
    mode: 'string',
  }),
  deletedBy: uuid('deleted_by'),
  deletedReason: text('deleted_reason'),
})

export const pendingDonationBoxItemRelations = relations(
  pendingDonationBoxItemTable,
  ({ one }) => ({
    donationBox: one(donationBoxTable, {
      fields: [pendingDonationBoxItemTable.donationBoxId],
      references: [donationBoxTable.id],
    }),
    incomingSku: one(incomingSkuTable, {
      fields: [pendingDonationBoxItemTable.incomingSkuId],
      references: [incomingSkuTable.id],
    }),
  }),
)

export type PendingDonationBoxItem = typeof pendingDonationBoxItemTable.$inferSelect

export type PendingDonationBoxItemInput = typeof pendingDonationBoxItemTable.$inferInsert

export type PendingDonationBoxItemUpdate = Partial<PendingDonationBoxItemInput> & { id: string }
