import { pgTable, timestamp, uuid, varchar, text } from 'drizzle-orm/pg-core'

import { offerorTable } from './offeror'

export const offerorDocumentTable = pgTable('offeror_documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerorId: uuid('offeror_id').references(() => offerorTable.id),
  name: varchar('name').notNull(),
  description: varchar('description').notNull(),
  documentUrl: varchar('document_url').notNull(),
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

export type OfferorDocument = typeof offerorDocumentTable.$inferSelect

export type OfferorDocumentInput = typeof offerorDocumentTable.$inferInsert

export type OfferorDocumentUpdate = Partial<OfferorDocumentInput> & { id: string }
