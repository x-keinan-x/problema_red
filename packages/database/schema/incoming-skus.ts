import { IncomingSkuStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  varchar,
  serial,
  real,
  integer,
  unique,
} from 'drizzle-orm/pg-core'

import { incomingSkuStatusEnum } from './enums'
import { offerorTable } from './offeror'
import { pendingDonationBoxItemTable } from './pending-donation-box-item'

export const incomingSkuTable = pgTable(
  'incoming_skus',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    displayId: serial('display_id').notNull().unique(),
    offerorId: uuid('offeror_id')
      .notNull()
      .references(() => offerorTable.id),
    offerorSkuCode: varchar('offeror_sku_code').notNull(),
    skuGloss: varchar('sku_gloss'),
    skuBrand: varchar('sku_brand'),
    unitPrice: real('unit_price'),
    quantity: integer('quantity'),
    status: incomingSkuStatusEnum('status').notNull().default(IncomingSkuStatus.UNDETERMINED),
    deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
    deletedBy: uuid('deleted_by'),
    deletedReason: varchar('deleted_reason'),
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
  },
  (table) => {
    return {
      offerorInternalCodeUnique: unique('offeror_id_offeror_code_unique').on(
        table.offerorId,
        table.offerorSkuCode,
      ),
    }
  },
)

export const incomingSkuRelations = relations(incomingSkuTable, ({ one, many }) => ({
  offeror: one(offerorTable, {
    fields: [incomingSkuTable.offerorId],
    references: [offerorTable.id],
  }),
  pendingDonationBoxItems: many(pendingDonationBoxItemTable),
}))

export type IncomingSku = typeof incomingSkuTable.$inferSelect

export type IncomingSkuInput = typeof incomingSkuTable.$inferInsert

export type IncomingSkuUpdate = Partial<IncomingSkuInput> & { id: string }
