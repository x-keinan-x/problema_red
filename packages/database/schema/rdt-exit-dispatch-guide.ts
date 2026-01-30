import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp } from 'drizzle-orm/pg-core'

import { exitDispatchGuideTable } from './exit-dispatch-guide'
import { rdtOfferTable } from './rdt-offer'

export const rdtExitDispatchGuideTable = pgTable('rdt_exit_dispatch_guides', {
  id: uuid('id').primaryKey().defaultRandom(),
  rdtOfferId: uuid('rdt_offer_id')
    .notNull()
    .references(() => rdtOfferTable.id),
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

export const rdtExitDispatchGuideRelations = relations(rdtExitDispatchGuideTable, ({ one }) => ({
  rdtOffer: one(rdtOfferTable, {
    fields: [rdtExitDispatchGuideTable.rdtOfferId],
    references: [rdtOfferTable.id],
  }),
  exitDispatchGuide: one(exitDispatchGuideTable, {
    fields: [rdtExitDispatchGuideTable.exitDispatchGuideId],
    references: [exitDispatchGuideTable.id],
  }),
}))

export type RDTExitDispatchGuide = typeof rdtExitDispatchGuideTable.$inferSelect

export type RDTExitDispatchGuideInput = typeof rdtExitDispatchGuideTable.$inferInsert
