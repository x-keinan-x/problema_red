import { StorageType } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, varchar, text } from 'drizzle-orm/pg-core'

import { loadTypeEnum } from './enums/load-type'
import { storageTypeEnum } from './enums/storage-type'
import { offerorStoreTable } from './offeror-store'

export const scheduledStoreEntryTable = pgTable('scheduled_store_entries', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerorStoreId: uuid('offeror_store_id').references(() => offerorStoreTable.id).notNull(),
  loadType: loadTypeEnum('load_type'),
  storageType: storageTypeEnum('storage_type').default(StorageType.DRY),
  notes: text('notes'),
  scheduledDate: timestamp('scheduled_date', {
    withTimezone: true,
    mode: 'string',
  }).notNull(),
  scheduledTime: varchar('scheduled_time').notNull(),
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

export const scheduledStoreEntryRelations = relations(scheduledStoreEntryTable, ({ one }) => ({
  offerorStore: one(offerorStoreTable, {
    fields: [scheduledStoreEntryTable.offerorStoreId],
    references: [offerorStoreTable.id],
  }),
}))

export type ScheduledStoreEntry = typeof scheduledStoreEntryTable.$inferSelect

export type ScheduledStoreEntryInput = typeof scheduledStoreEntryTable.$inferInsert
