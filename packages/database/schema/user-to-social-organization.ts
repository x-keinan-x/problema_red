import { relations } from 'drizzle-orm'
import { pgTable, uuid, primaryKey, timestamp } from 'drizzle-orm/pg-core'

import { socialOrganizationTable } from './social-organization'
import { userTable } from './user'

export const userToSocialOrganizationTable = pgTable('user_to_social_organization', {
  userId: uuid('user_id')
    .notNull()
    .references(() => userTable.id, { onDelete: 'cascade' }),
  socialOrganizationId: uuid('social_organization_id')
    .notNull()
    .references(() => socialOrganizationTable.id),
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
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.socialOrganizationId] }),
}))

export const userToSocialOrganizationRelations = relations(userToSocialOrganizationTable, ({ one }) => ({
  user: one(userTable, {
    fields: [userToSocialOrganizationTable.userId],
    references: [userTable.id],
  }),
  socialOrganization: one(socialOrganizationTable, {
    fields: [userToSocialOrganizationTable.socialOrganizationId],
    references: [socialOrganizationTable.id],
  }),
}))

export type UserToSocialOrganization = typeof userToSocialOrganizationTable.$inferSelect

export type UserToSocialOrganizationInput = typeof userToSocialOrganizationTable.$inferInsert