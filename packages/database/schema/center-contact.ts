import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, boolean, timestamp, text } from 'drizzle-orm/pg-core'

import { centerTable } from './center'

export const centerContactTable = pgTable('center_contacts', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id),
  fullName: varchar('full_name'),
  rut: varchar('rut'),
  email: varchar('email'),
  phone: varchar('phone'),
  mobile: varchar('mobile'),
  type: varchar('type'),
  role: varchar('role'),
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

export const centerContactRelations = relations(centerContactTable, ({ one }) => ({
  center: one(centerTable, {
    fields: [centerContactTable.centerId],
    references: [centerTable.id],
  }),
}))

export type CenterContact = typeof centerContactTable.$inferSelect

export type CenterContactInput = typeof centerContactTable.$inferInsert
