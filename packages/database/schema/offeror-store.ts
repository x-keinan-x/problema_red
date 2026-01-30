import { OfferorStoreStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  varchar,
  text,
  serial,
  integer,
  unique,
} from 'drizzle-orm/pg-core'

import { entryDispatchGuideTable } from './entry-dispatch-guide'
import { communesEnum, regionEnum } from './enums'
import { offerorStoreStatusEnum } from './enums/offeror-store-status'
import { offerorTable } from './offeror'
import { recursiveModelTable } from './recursive-model'

export const offerorStoreTable = pgTable(
  'offeror_stores',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    displayId: serial('display_id').notNull().unique(),
    offerorId: uuid('offeror_id')
      .references(() => offerorTable.id)
      .notNull(),
    recursiveModelId: uuid('recursive_model_id').references(() => recursiveModelTable.id),
    name: varchar('name').notNull(),
    status: offerorStoreStatusEnum('status').notNull().default(OfferorStoreStatus.ACTIVE),
    internalCode: integer('internal_code').notNull(),
    addressStreet: varchar('address_street'),
    addressNumber: varchar('address_number'),
    addressNotes: text('address_notes'),
    commune: communesEnum('commune'),
    region: regionEnum('region'),
    coordLat: varchar('coord_lat'),
    coordLng: varchar('coord_lng'),
    retirementSchedule: varchar('retirement_schedule'),
    retirementNotes: text('retirement_notes'),
    indeterminateReason: text('indeterminate_reason'),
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
  (table) => {
    return {
      offerorInternalCodeUnique: unique('offeror_internal_code_unique').on(
        table.offerorId,
        table.internalCode,
      ),
    }
  },
)

export const offerorStoreRelations = relations(offerorStoreTable, ({ one, many }) => ({
  offeror: one(offerorTable, {
    fields: [offerorStoreTable.offerorId],
    references: [offerorTable.id],
  }),
  recursiveModel: one(recursiveModelTable, {
    fields: [offerorStoreTable.recursiveModelId],
    references: [recursiveModelTable.id],
  }),
  entryDispatchGuides: many(entryDispatchGuideTable),
}))

export type OfferorStore = typeof offerorStoreTable.$inferSelect

export type OfferorStoreInput = typeof offerorStoreTable.$inferInsert

export type OfferorStoreUpdate = Partial<OfferorStoreInput> & { id: string }
