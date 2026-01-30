import { SocialOrganizationStatus, SocialOrganizationType, Priority } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, text, date, timestamp, boolean, serial } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { descriptionTable } from './description'
import {
  socialOrganizationStatusEnum,
  socialOrganizationTypeEnum,
  socialOrganizationDisabledReasonEnum,
  socialOrganizationResolutionNumberEnum,
  priorityEnum,
  communesEnum,
  regionEnum,
} from './enums'
import { socialOrganizationRequestTable } from './social-organization-request'

export const socialOrganizationTable = pgTable('social_organizations', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  rut: varchar('rut').unique(),
  legalName: varchar('legal_name').unique(),
  name: varchar('name').notNull(),
  addressStreet: varchar('address_street'),
  addressNumber: varchar('address_number'),
  addressNotes: text('address_notes'),
  commune: communesEnum('commune'),
  region: regionEnum('region'),
  activity: varchar('activity'),
  type: socialOrganizationTypeEnum('type').notNull().default(SocialOrganizationType.NORMAL),
  descriptionId: uuid('description_id').references(() => descriptionTable.id),
  requestId: uuid('request_id').references(() => socialOrganizationRequestTable.id),
  status: socialOrganizationStatusEnum('status')
    .notNull()
    .default(SocialOrganizationStatus.ENABLED),
  disabledReason: socialOrganizationDisabledReasonEnum('disabled_reason'),
  resolutionNumber: socialOrganizationResolutionNumberEnum('resolution_number'),

  priority: priorityEnum('priority').notNull().default(Priority.NORMAL),
  resolutionDate: date('resolution_date'),
  inclusionDate: date('inclusion_date'),
  coordLat: varchar('coord_lat'),
  coordLng: varchar('coord_lng'),
  hasLegalPersonality: boolean('has_legal_personality'),
  legalRepresentativeName: varchar('legal_representative_name'),
  legalRepresentativeRUT: varchar('legal_representative_rut'),
  legalRepresentativeEmail: varchar('legal_representative_email'),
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

export const socialOrganizationRelations = relations(socialOrganizationTable, ({ one, many }) => ({
  description: one(descriptionTable, {
    fields: [socialOrganizationTable.descriptionId],
    references: [descriptionTable.id],
  }),
  request: one(socialOrganizationRequestTable, {
    fields: [socialOrganizationTable.requestId],
    references: [socialOrganizationRequestTable.id],
  }),
  centers: many(centerTable),
}))

export type SocialOrganization = typeof socialOrganizationTable.$inferSelect

export type SocialOrganizationInput = typeof socialOrganizationTable.$inferInsert
