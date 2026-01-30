import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, boolean, timestamp, text } from 'drizzle-orm/pg-core'

import { offerorStoreTable } from './offeror-store'

export const offerorStoreContactTable = pgTable('offeror_store_contacts', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerorStoreId: uuid('offeror_store_id')
    .notNull()
    .references(() => offerorStoreTable.id),
  firstName: varchar('first_name'),
  fatherLastName: varchar('father_last_name'),
  motherLastName: varchar('mother_last_name'),
  email: varchar('email'),
  phone: varchar('phone'),
  type: varchar('type'),
  role: varchar('role'),
  rut: varchar('rut'),
  isActive: boolean('is_active').notNull().default(true),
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
  deletedAt: timestamp('deleted_at', {
    withTimezone: true,
    mode: 'string',
  }),
  deletedBy: uuid('deleted_by'),
  deletedReason: text('deleted_reason'),
})

export const offerorStoreContactRelations = relations(offerorStoreContactTable, ({ one }) => ({
  offerorStore: one(offerorStoreTable, {
    fields: [offerorStoreContactTable.offerorStoreId],
    references: [offerorStoreTable.id],
  }),
}))

export type OfferorStoreContact = typeof offerorStoreContactTable.$inferSelect

export type OfferorStoreContactInput = typeof offerorStoreContactTable.$inferInsert
