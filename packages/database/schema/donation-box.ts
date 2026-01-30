import { DonationBoxStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, serial, integer, boolean, varchar } from 'drizzle-orm/pg-core'

import { donationBoxItemTable } from './donation-box-item'
import { donationCorrelativeTable } from './donation-correlative'
import { donationBoxStatusEnum, donationCorrelativeTypeEnum } from './enums'
import { offerorStoreTable } from './offeror-store'

export const donationBoxTable = pgTable('donation_boxes', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  donationCorrelativeId: uuid('donation_correlative_id').references(
    () => donationCorrelativeTable.id,
  ),
  offerorStoreId: uuid('offeror_store_id').references(() => offerorStoreTable.id),
  type: donationCorrelativeTypeEnum('type'),
  internalBoxNumber: integer('internal_box_number'),
  weight: integer('weight').notNull().default(0),
  status: donationBoxStatusEnum('status').notNull().default(DonationBoxStatus.PENDING_PROCESSING),
  pickupNotes: varchar('pickup_notes'),
  pickupSchedule: varchar('pickup_schedule'),
  hasUndeterminedOfferorStore: boolean('has_undetermined_offeror_store').notNull().default(false),
  hasUndeterminedItems: boolean('has_undetermined_items').notNull().default(false),
  ownCorrelative: boolean('own_correlative').notNull().default(false),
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

export const donationBoxRelations = relations(donationBoxTable, ({ one, many }) => ({
  donationCorrelative: one(donationCorrelativeTable, {
    fields: [donationBoxTable.donationCorrelativeId],
    references: [donationCorrelativeTable.id],
  }),
  offerorStore: one(offerorStoreTable, {
    fields: [donationBoxTable.offerorStoreId],
    references: [offerorStoreTable.id],
  }),
  donationBoxItems: many(donationBoxItemTable),
}))

export type DonationBox = typeof donationBoxTable.$inferSelect

export type DonationBoxInput = typeof donationBoxTable.$inferInsert

export type DonationBoxUpdate = Partial<DonationBoxInput> & { id: string }
