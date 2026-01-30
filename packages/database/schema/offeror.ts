import { OfferorType, OfferorStatus, OfferorDeliveryFrequency } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, varchar, text, serial } from 'drizzle-orm/pg-core'

import { carrierTable } from './carrier'
import { entryDispatchGuideTable } from './entry-dispatch-guide'
import { offerorDeliveryFrequencyEnum } from './enums'
import { communesEnum } from './enums/communes'
import { distributionChannelEnum } from './enums/distribution-channel'
import { offerorStatusEnum } from './enums/offeror-status'
import { offerorTypeEnum } from './enums/offeror-type'
import { regionEnum } from './enums/region'
import { offerorDocumentTable } from './offeror-document'
import { offerorHistoryTable } from './offeror-history'
import { offerorStoreTable } from './offeror-store'
import { userToOfferorTable } from './user-to-offeror'

export const offerorTable = pgTable('offerors', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  legalName: varchar('legal_name').notNull().unique(),
  name: varchar('name'),
  rut: varchar('rut').unique(),
  type: offerorTypeEnum('type').notNull().default(OfferorType.COMPANY),
  status: offerorStatusEnum('status').notNull().default(OfferorStatus.PENDING_APPROVAL),
  deliveryFrequency: offerorDeliveryFrequencyEnum('delivery_frequecy')
    .notNull()
    .default(OfferorDeliveryFrequency.REGULAR),
  distributionChannels: distributionChannelEnum('distribution_channels')
    .array()
    .notNull()
    .default([]),
  addressStreet: varchar('address_street'),
  addressNumber: varchar('address_number'),
  addressNotes: text('address_notes'),
  commune: communesEnum('commune'),
  region: regionEnum('region'),
  legalRepresentativeName: varchar('legal_representative_name'),
  legalRepresentativeRut: varchar('legal_representative_rut'),
  legalRepresentativePhone: varchar('legal_representative_phone'),
  legalRepresentativeEmail: varchar('legal_representative_email'),
  coordLat: varchar('coord_lat'),
  coordLng: varchar('coord_lng'),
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
})

export const offerorRelations = relations(offerorTable, ({ many }) => ({
  userToOfferors: many(userToOfferorTable),
  stores: many(offerorStoreTable),
  history: many(offerorHistoryTable),
  documents: many(offerorDocumentTable),
  entryDispatchGuides: many(entryDispatchGuideTable),
  carriers: many(carrierTable),
}))

export type Offeror = typeof offerorTable.$inferSelect

export type OfferorInput = typeof offerorTable.$inferInsert

export type OfferorUpdateInput = Partial<OfferorInput> & { id: string }

export type OfferorField = keyof Omit<
  Offeror,
  'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'deletedBy' | 'deletedReason'
>
