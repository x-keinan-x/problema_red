import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, boolean, timestamp, text } from 'drizzle-orm/pg-core'

import { offerorTable } from './offeror'

export const offerorContactTable = pgTable('offeror_contacts', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerorId: uuid('offeror_id')
    .notNull()
    .references(() => offerorTable.id),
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

export const offerorContactRelations = relations(offerorContactTable, ({ one }) => ({
  offeror: one(offerorTable, {
    fields: [offerorContactTable.offerorId],
    references: [offerorTable.id],
  }),
}))

export type OfferorContact = typeof offerorContactTable.$inferSelect

export type OfferorContactInput = typeof offerorContactTable.$inferInsert
