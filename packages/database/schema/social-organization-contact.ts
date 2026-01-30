import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, boolean, timestamp, text } from 'drizzle-orm/pg-core'

import { socialOrganizationTable } from './social-organization'

export const socialOrganizationContactTable = pgTable('social_organization_contacts', {
  id: uuid('id').primaryKey().defaultRandom(),
  socialOrganizationId: uuid('social_organization_id')
    .notNull()
    .references(() => socialOrganizationTable.id),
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

export const socialOrganizationContactRelations = relations(socialOrganizationContactTable, ({ one }) => ({
  socialOrganization: one(socialOrganizationTable, {
    fields: [socialOrganizationContactTable.socialOrganizationId],
    references: [socialOrganizationTable.id],
  }),
}))

export type SocialOrganizationContact = typeof socialOrganizationContactTable.$inferSelect

export type SocialOrganizationContactInput = typeof socialOrganizationContactTable.$inferInsert
