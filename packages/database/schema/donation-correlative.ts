import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core'

import { donationBoxTable } from './donation-box'
import { donationCorrelativeStatusEnum, donationCorrelativeTypeEnum } from './enums'
import { offerorStoreTable } from './offeror-store'
import { rdtOfferTable } from './rdt-offer'

export const donationCorrelativeTable = pgTable('donation_correlatives', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerorStoreId: uuid('offeror_store_id')
    .references(() => offerorStoreTable.id),
  status: donationCorrelativeStatusEnum('status'),
  type: donationCorrelativeTypeEnum('type'),
  retrievalDate: timestamp('retrieval_date', {
    withTimezone: true,
    mode: 'string',
  }),
  retrievalTime: varchar('retrieval_time'),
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

export const donationCorrelativeRelations = relations(donationCorrelativeTable, ({ one, many }) => ({
  offerorStore: one(offerorStoreTable, {
    fields: [donationCorrelativeTable.offerorStoreId],
    references: [offerorStoreTable.id],
  }),
  donationBoxes: many(donationBoxTable),
  rdtOffer: one(rdtOfferTable, {
    fields: [donationCorrelativeTable.id],
    references: [rdtOfferTable.donationCorrelativeId],
  }),
}))

export type DonationCorrelative = typeof donationCorrelativeTable.$inferSelect

export type DonationCorrelativeInput = typeof donationCorrelativeTable.$inferInsert
