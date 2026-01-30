import { Weekday } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, integer, boolean, jsonb, uuid, timestamp } from 'drizzle-orm/pg-core'

import { beneficiaryTable } from './beneficiaries'
import { centerTable } from './center'
import { distributionChannelEnum } from './enums/distribution-channel'
import { operationDayTable } from './operation-day'

export const centerConfigurationTable = pgTable('center_configuration', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id),
  amountOfBeneficiary: integer('amount_of_beneficiary').notNull(),
  appliesBasket: boolean('applies_basket').notNull().default(false),
  peoplePerBasket: integer('people_per_basket').notNull().default(1),
  acceptsSeals: boolean('accepts_seals').notNull().default(false),
  receivesAlert: boolean('receives_alert').notNull().default(false),
  pickedUpDays: jsonb('picked_up_days').$type<Record<Weekday, boolean>>().notNull().default({
    [Weekday.MONDAY]: false,
    [Weekday.TUESDAY]: false,
    [Weekday.WEDNESDAY]: false,
    [Weekday.THURSDAY]: false,
    [Weekday.FRIDAY]: false,
    [Weekday.SATURDAY]: false,
    [Weekday.SUNDAY]: false,
  }),
  highValue: boolean('high_value').notNull().default(false),
  requestsForOthers: boolean('requests_for_others').notNull().default(false),
  requestsForSelf: boolean('requests_for_self').notNull().default(false),
  distributionChannels: distributionChannelEnum('distribution_channels')
    .array()
    .notNull()
    .default([]),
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

export const centerConfigurationRelations = relations(centerConfigurationTable, ({ one, many }) => ({
  center: one(centerTable, {
    fields: [centerConfigurationTable.centerId],
    references: [centerTable.id],
  }),
  beneficiaries: one(beneficiaryTable, {
    fields: [centerConfigurationTable.id],
    references: [beneficiaryTable.centerConfigurationId],
  }),
  operationDays: many(operationDayTable),
}))

export type CenterConfiguration = typeof centerConfigurationTable.$inferSelect

export type CenterConfigurationInput = typeof centerConfigurationTable.$inferInsert
