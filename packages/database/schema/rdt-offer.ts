import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, varchar } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { donationCorrelativeTable } from './donation-correlative'
import { rdtOfferStatusEnum } from './enums/rdt-offer-status'
import { userTable } from './user'

export const rdtOfferTable = pgTable('rdt_offers', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id),
  donationCorrelativeId: uuid('donation_correlative_id')
    .notNull()
    .references(() => donationCorrelativeTable.id),
  status: rdtOfferStatusEnum('status'),
  acceptedAt: timestamp('accepted_at', {
    withTimezone: true,
    mode: 'string',
  }),
  pickedUpAt: timestamp('picked_up_at', {
    withTimezone: true,
    mode: 'string',
  }),
  cancelledAt: timestamp('cancelled_at', {
    withTimezone: true,
    mode: 'string',
  }),
  acceptedBy: uuid('accepted_by')
    .references(() => userTable.id),
  observations: varchar('observations'),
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

export const rdtOfferRelations = relations(rdtOfferTable, ({ one }) => ({
  center: one(centerTable, {
    fields: [rdtOfferTable.centerId],
    references: [centerTable.id],
  }),
  donationCorrelative: one(donationCorrelativeTable, {
    fields: [rdtOfferTable.donationCorrelativeId],
    references: [donationCorrelativeTable.id],
  }),
}))

export type RDTOffer = typeof rdtOfferTable.$inferSelect

export type RDTOfferInput = typeof rdtOfferTable.$inferInsert
