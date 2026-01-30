import { relations } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  timestamp,
  integer,
  boolean,
  doublePrecision,
  varchar,
  date,
} from 'drizzle-orm/pg-core'

import { donationBoxTable } from './donation-box'
import { internalSkuTable } from './internal-sku'

export const donationBoxItemTable = pgTable('donation_box_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  donationBoxId: uuid('donation_box_id')
    .references(() => donationBoxTable.id)
    .notNull(),
  internalSkuId: uuid('internal_sku_id')
    .notNull()
    .references(() => internalSkuTable.id),
  quantity: integer('quantity').notNull(),
  unitPrice: doublePrecision('unit_price').notNull(),
  expirationDate: date('expiration_date'),
  offerorSkuCode: varchar('offeror_sku_code').notNull(),
  hasPendingSKUIntegration: boolean('has_pending_sku_integration').notNull().default(false),
  hasRecoveryRateExemption: boolean('has_recovery_rate_exemption').notNull().default(false),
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
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
  deletedBy: uuid('deleted_by'),
  deletedReason: varchar('deleted_reason'),
})

export const donationBoxItemRelations = relations(donationBoxItemTable, ({ one }) => ({
  donationBox: one(donationBoxTable, {
    fields: [donationBoxItemTable.donationBoxId],
    references: [donationBoxTable.id],
  }),
  internalSku: one(internalSkuTable, {
    fields: [donationBoxItemTable.internalSkuId],
    references: [internalSkuTable.id],
  }),
}))

export type DonationBoxItem = typeof donationBoxItemTable.$inferSelect

export type DonationBoxItemInput = typeof donationBoxItemTable.$inferInsert

export type DonationBoxItemUpdate = Partial<DonationBoxItemInput> & { id: string }
