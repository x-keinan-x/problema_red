import { EntryDispatchGuideStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  varchar,
  text,
  boolean,
  serial,
  real,
  uniqueIndex,
  integer,
} from 'drizzle-orm/pg-core'

import { entryDispatchGuideItemTable } from './entry-dispatch-guide-item'
import { distributionChannelEnum, entryDispatchGuideStatusEnum } from './enums'
import { materialTable } from './material'
import { offerorTable } from './offeror'
import { offerorCertificateTable } from './offeror-certificate'
import { offerorStoreTable } from './offeror-store'
import { requiresSelectionItemTable } from './requires-selection-item'
import { userTable } from './user'

export const entryDispatchGuideTable = pgTable(
  'entry_dispatch_guides',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    displayId: serial('display_id').notNull().unique(),
    createdBy: uuid('created_by').references(() => userTable.id),
    offerorId: uuid('offeror_id').references(() => offerorTable.id),
    offerorCertificateId: uuid('offeror_certificate_id').references(
      () => offerorCertificateTable.id,
    ),
    offerorStoreId: uuid('offeror_store_id').references(() => offerorStoreTable.id),
    status: entryDispatchGuideStatusEnum('status')
      .notNull()
      .default(EntryDispatchGuideStatus.IN_DRAFT),
    guideNumber: integer('guide_number').notNull(),
    guideDate: timestamp('guide_date', {
      withTimezone: true,
      mode: 'string',
    }).notNull(),
    truckArrivalTime: varchar('truck_arrival_time'),
    truckDepartureTime: varchar('truck_departure_time'),
    distributionChannel: distributionChannelEnum('distribution_channel').notNull(),
    requiresReissue: boolean('requires_reissue').notNull().default(false),
    requiresOfferorCertificate: boolean('requires_offeror_certificate').notNull().default(false),
    rejectedReason: text('rejected_reason'),
    receptionDate: timestamp('reception_date', {
      withTimezone: true,
      mode: 'string',
    }),
    comments: text('comments'),
    weight: real('weight').notNull().default(0),
    reissuedGuideNumber: varchar('reissued_guide_number'),
    reissuedGuideDate: timestamp('reissued_guide_date', {
      withTimezone: true,
      mode: 'string',
    }),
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
  (table) => ({
    uniqueOfferorGuide: uniqueIndex('unique_offeror_guide').on(table.offerorId, table.guideNumber),
  }),
)

export const entryDispatchGuideRelations = relations(entryDispatchGuideTable, ({ one, many }) => ({
  createdBy: one(userTable, {
    fields: [entryDispatchGuideTable.createdBy],
    references: [userTable.id],
  }),
  offeror: one(offerorTable, {
    fields: [entryDispatchGuideTable.offerorId],
    references: [offerorTable.id],
  }),
  offerorStore: one(offerorStoreTable, {
    fields: [entryDispatchGuideTable.offerorStoreId],
    references: [offerorStoreTable.id],
  }),
  offerorCertificate: one(offerorCertificateTable, {
    fields: [entryDispatchGuideTable.offerorCertificateId],
    references: [offerorCertificateTable.id],
  }),
  entryDispatchGuideItems: many(entryDispatchGuideItemTable),
  requiresSelectionItems: many(requiresSelectionItemTable),
  material: many(materialTable),
}))

export type EntryDispatchGuide = typeof entryDispatchGuideTable.$inferSelect

export type EntryDispatchGuideInput = typeof entryDispatchGuideTable.$inferInsert

export type EntryDispatchGuideUpdate = Partial<EntryDispatchGuideInput> & { id: string }
