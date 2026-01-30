import { CenterStatus, PickupFrequency, Priority } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, text, date, timestamp, boolean, serial } from 'drizzle-orm/pg-core'

import { centerConfigurationTable } from './center-configuration'
import { centerContactTable } from './center-contact'
import { centerInventoryItemTable } from './center-inventory-item'
import { centerToCenterGroupTable } from './center-to-center-group'
import { descriptionTable } from './description'
import { communesEnum, priorityEnum, regionEnum } from './enums'
import { centerStatusEnum } from './enums/center-status'
import { pickupFrequencyEnum } from './enums/pickup-frequency'
import { socialOrganizationTable } from './social-organization'
import { userToCenterTable } from './user-to-center'

export const centerTable = pgTable('centers', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  socialOrganizationId: uuid('social_organization_id')
    .notNull()
    .references(() => socialOrganizationTable.id),
  name: varchar('name').notNull(),
  description: text('description'),
  addressStreet: varchar('address_street'),
  addressNumber: varchar('address_number'),
  commune: communesEnum('commune').notNull(),
  region: regionEnum('region').notNull(),
  addressNotes: text('address_notes'),
  phone: varchar('phone'),
  coordLat: varchar('coord_lat'),
  coordLng: varchar('coord_lng'),
  incorporationDate: date('incorporation_date'),
  status: centerStatusEnum('status').notNull().default(CenterStatus.ACTIVE),
  priority: priorityEnum('priority').notNull().default(Priority.NORMAL),
  descriptionId: uuid('description_id').references(() => descriptionTable.id),
  requiresTransport: boolean('requires_transport').notNull().default(false),
  appliesOverstock: boolean('applies_overstock').notNull().default(false),
  isNeighborhoodAssociation: boolean('is_neighborhood_association').notNull().default(false), // junta de vecinos
  isMember: boolean('is_member').notNull().default(false), // socio
  pickupFrequency: pickupFrequencyEnum('pickup_frequency')
    .notNull()
    .default(PickupFrequency.NOT_DEFINED),
  statusUpdatedAt: timestamp('status_updated_at', {
    withTimezone: true,
    mode: 'string',
  }),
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

export const centerRelations = relations(centerTable, ({ one, many }) => ({
  socialOrganization: one(socialOrganizationTable, {
    fields: [centerTable.socialOrganizationId],
    references: [socialOrganizationTable.id],
  }),
  centerContacts: many(centerContactTable),
  centerConfiguration: one(centerConfigurationTable, {
    fields: [centerTable.id],
    references: [centerConfigurationTable.centerId],
  }),
  userToCenters: many(userToCenterTable),
  centerInventoryItems: many(centerInventoryItemTable),
  centerToCenterGroups: many(centerToCenterGroupTable),
}))

export type Center = typeof centerTable.$inferSelect

export type CenterInput = typeof centerTable.$inferInsert
