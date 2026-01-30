import { relations } from 'drizzle-orm'
import { pgTable, integer, uuid, timestamp, unique } from 'drizzle-orm/pg-core'

import { centerConfigurationTable } from './center-configuration'

export const beneficiaryTable = pgTable('beneficiaries', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerConfigurationId: uuid('center_configuration_id')
    .notNull()
    .references(() => centerConfigurationTable.id),
  men: integer('men').notNull().default(0),
  women: integer('women').notNull().default(0),
  total: integer('total').notNull().default(0),
  pets: integer('pets').notNull().default(0),
  dogs: integer('dogs').notNull().default(0),
  cats: integer('cats').notNull().default(0),
  others: integer('others').notNull().default(0),
  age0to2: integer('age_0_to_2').notNull().default(0),
  age3to5: integer('age_3_to_5').notNull().default(0),
  age6to13: integer('age_6_to_13').notNull().default(0),
  age14to17: integer('age_14_to_17').notNull().default(0),
  age18to29: integer('age_18_to_29').notNull().default(0),
  age30to59: integer('age_30_to_59').notNull().default(0),
  age60Plus: integer('age_60_plus').notNull().default(0),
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
    .$onUpdate(() => new Date().toISOString())
}, (table) => ({
  uniqueCenterConfiguration: unique().on(table.centerConfigurationId),
}))

export const beneficiaryRelations = relations(beneficiaryTable, ({ one }) => ({
  centerConfiguration: one(centerConfigurationTable, {
    fields: [beneficiaryTable.centerConfigurationId],
    references: [centerConfigurationTable.id],
  }),
}))

export type Beneficiary = typeof beneficiaryTable.$inferSelect

export type BeneficiaryInput = typeof beneficiaryTable.$inferInsert
