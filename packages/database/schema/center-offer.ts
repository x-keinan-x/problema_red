import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp } from 'drizzle-orm/pg-core'

import { centerSupplyRequestTable } from './center-supply-request'
import { distributionChannelEnum } from './enums/distribution-channel'
import { offerTable } from './offer'

export const centerOfferTable = pgTable('center_offers', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerSupplyRequestId: uuid('center_supply_request_id')
    .references(() => centerSupplyRequestTable.id),
  offerId: uuid('offer_id')
    .notNull()
    .references(() => offerTable.id),
  channel : distributionChannelEnum('channel'),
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

export const centerOfferRelations = relations(centerOfferTable, ({ one }) => ({
  centerSupplyRequest: one(centerSupplyRequestTable, {
    fields: [centerOfferTable.centerSupplyRequestId],
    references: [centerSupplyRequestTable.id],
  }),
  offer: one(offerTable, {
    fields: [centerOfferTable.offerId],
    references: [offerTable.id],
  }),
}))

export type CenterOffer = typeof centerOfferTable.$inferSelect

export type CenterOfferInput = typeof centerOfferTable.$inferInsert
