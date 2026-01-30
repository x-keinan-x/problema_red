import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text, boolean, varchar, unique } from 'drizzle-orm/pg-core'

import { entryDispatchGuideItemTable } from './entry-dispatch-guide-item'
import { internalSkuTable } from './internal-sku'
import { offerorTable } from './offeror'

export const offerorSkuTable = pgTable(
  'offeror_skus',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    offerorId: uuid('offeror_id')
      .notNull()
      .references(() => offerorTable.id),
    internalSkuId: uuid('internal_sku_id')
      .notNull()
      .references(() => internalSkuTable.id),
    code: varchar('code').notNull(),
    isActive: boolean('is_active').notNull().default(true),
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
    deletedReason: text('deleted_reason'),
  },
  (table) => {
    return {
      offerorCodeUnique: unique('offeror_code_unique').on(table.offerorId, table.code),
    }
  },
)

export const offerorSkuRelations = relations(offerorSkuTable, ({ many, one }) => ({
  entryDispatchGuideItems: many(entryDispatchGuideItemTable),
  internalSku: one(internalSkuTable, {
    fields: [offerorSkuTable.internalSkuId],
    references: [internalSkuTable.id],
  }),
  offeror: one(offerorTable, {
    fields: [offerorSkuTable.offerorId],
    references: [offerorTable.id],
  })
}))

export type OfferorSku = typeof offerorSkuTable.$inferSelect

export type OfferorSkuInput = typeof offerorSkuTable.$inferInsert

export type OfferorSkuUpdate = Partial<OfferorSkuInput> & { id: string }
