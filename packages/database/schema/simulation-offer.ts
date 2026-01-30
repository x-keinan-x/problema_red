import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { offerTable } from './offer'
import { simulationTable } from './simulation'

export const simulationOfferTable = pgTable('simulation_offers', {
  id: uuid('id').primaryKey().defaultRandom(),
  simulationId: uuid('simulation_id')
    .notNull()
    .references(() => simulationTable.id),
  offerId: uuid('offer_id')
    .notNull()
    .references(() => offerTable.id),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id),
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

export const simulationOfferRelations = relations(simulationOfferTable, ({ one }) => ({
  simulation: one(simulationTable, {
    fields: [simulationOfferTable.simulationId],
    references: [simulationTable.id],
  }),
  offer: one(offerTable, {
    fields: [simulationOfferTable.offerId],
    references: [offerTable.id],
  }),
  center: one(centerTable, {
    fields: [simulationOfferTable.centerId],
    references: [centerTable.id],
  }),
}))

export type SimulationOffer = typeof simulationOfferTable.$inferSelect

export type SimulationOfferInput = typeof simulationOfferTable.$inferInsert
