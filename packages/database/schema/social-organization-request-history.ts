import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text, varchar } from 'drizzle-orm/pg-core'

import { historyActionEnum } from './enums'
import { socialOrganizationRequestTable } from './social-organization-request'
import { userTable } from './user'

export const socialOrganizationRequestHistoryTable = pgTable('social_organization_request_history', {
  id: uuid('id').primaryKey().defaultRandom(),
  socialOrganizationRequestId: uuid('social_organization_request_id')
    .notNull()
    .references(() => socialOrganizationRequestTable.id),
  fieldChanged: varchar('field_changed', { length: 255 }).notNull(),
  previousValue: text('previous_value'),
  newValue: text('new_value'),
  action: historyActionEnum('action').notNull(),
  createdBy: uuid('created_by')
    .references(() => userTable.id),
  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
  note: text('note'),
})

export const socialOrganizationRequestHistoryRelations = relations(
  socialOrganizationRequestHistoryTable,
  ({ one }) => ({
    socialOrganizationRequest: one(socialOrganizationRequestTable, {
      fields: [socialOrganizationRequestHistoryTable.socialOrganizationRequestId],
      references: [socialOrganizationRequestTable.id],
    }),
    createdByUser: one(userTable, {
      fields: [socialOrganizationRequestHistoryTable.createdBy],
      references: [userTable.id],
    }),
  })
)

export type SocialOrganizationRequestHistory = typeof socialOrganizationRequestHistoryTable.$inferSelect

export type SocialOrganizationRequestHistoryInput = typeof socialOrganizationRequestHistoryTable.$inferInsert

export type SocialOrganizationRequestHistoryInsertInput = Omit<SocialOrganizationRequestHistoryInput, 'id' | 'createdAt'>

export type SocialOrganizationRequestHistoryUpdateInput = Partial<Omit<SocialOrganizationRequestHistoryInput, 'id' | 'createdAt'>>
