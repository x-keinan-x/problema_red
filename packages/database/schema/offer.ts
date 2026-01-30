import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core'

import { offerStatusEnum } from './enums/offer-status'
import { offerTypeEnum } from './enums/offer-type'
import { offerItemTable } from './offer-item'
import { userTable } from './user'

export const offerTable = pgTable('offers', {
  id: uuid('id').primaryKey().defaultRandom(),
  // TODO: Add ExitDispatchGuide_id
  status: offerStatusEnum('status'),
  type: offerTypeEnum('type'),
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

export const offerRelations = relations(offerTable, ({ many }) => ({
  offerItems: many(offerItemTable),
}))

export type Offer = typeof offerTable.$inferSelect

export type OfferInput = typeof offerTable.$inferInsert

export type OfferUpdate = Partial<OfferInput> & { id: string }
