import { SocialOrganizationDocumentStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core'

import {
  socialOrganizationDocumentTypeEnum,
  socialOrganizationDocumentStatusEnum,
  rejectionReasonEnum,
} from './enums'
import { socialOrganizationRequestTable } from './social-organization-request'
import { userTable } from './user'

export const socialOrganizationDocumentTable = pgTable('social_organization_documents', {
  id: uuid('id').primaryKey().defaultRandom(),
  socialOrganizationRequestId: uuid('social_organization_request_id')
    .notNull()
    .references(() => socialOrganizationRequestTable.id),
  documentType: socialOrganizationDocumentTypeEnum('document_type').notNull(),
  status: socialOrganizationDocumentStatusEnum('status').notNull().default(SocialOrganizationDocumentStatus.PENDING),
  validatedAt: timestamp('validated_at', {
    withTimezone: true,
    mode: 'string',
  }),
  validatedBy: uuid('validated_by').references(() => userTable.id),
  rejectionReason: rejectionReasonEnum('rejection_reason'),
  fileUrl: varchar('file_url').notNull(),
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
})

export const socialOrganizationDocumentRelations = relations(
  socialOrganizationDocumentTable,
  ({ one }) => ({
    socialOrganizationRequest: one(socialOrganizationRequestTable, {
      fields: [socialOrganizationDocumentTable.socialOrganizationRequestId],
      references: [socialOrganizationRequestTable.id],
    }),
    validatedByUser: one(userTable, {
      fields: [socialOrganizationDocumentTable.validatedBy],
      references: [userTable.id],
    }),
  })
)

export type SocialOrganizationDocument = typeof socialOrganizationDocumentTable.$inferSelect

export type SocialOrganizationDocumentInput = typeof socialOrganizationDocumentTable.$inferInsert

export type SocialOrganizationDocumentUpdate = Partial<SocialOrganizationDocumentInput> & { id: string }
