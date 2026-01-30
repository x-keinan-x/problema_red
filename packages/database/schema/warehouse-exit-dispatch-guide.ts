import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp } from 'drizzle-orm/pg-core'

import { exitDispatchGuideTable } from './exit-dispatch-guide'
import { offerTable } from './offer'

export const warehouseExitDispatchGuideTable = pgTable('warehouse_exit_dispatch_guides', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerId: uuid('offer_id')
    .notNull()
    .references(() => offerTable.id),
  exitDispatchGuideId: uuid('exit_dispatch_guide_id')
    .notNull()
    .references(() => exitDispatchGuideTable.id),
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
})

export const warehouseExitDispatchGuideRelations = relations(
  warehouseExitDispatchGuideTable,
  ({ one }) => ({
    offer: one(offerTable, {
      fields: [warehouseExitDispatchGuideTable.offerId],
      references: [offerTable.id],
    }),
    exitDispatchGuide: one(exitDispatchGuideTable, {
      fields: [warehouseExitDispatchGuideTable.exitDispatchGuideId],
      references: [exitDispatchGuideTable.id],
    }),
  }),
)

export type WarehouseExitDispatchGuide = typeof warehouseExitDispatchGuideTable.$inferSelect

export type WarehouseExitDispatchGuideInput = typeof warehouseExitDispatchGuideTable.$inferInsert
