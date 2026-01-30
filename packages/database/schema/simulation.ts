import { SimulationStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, varchar, serial } from 'drizzle-orm/pg-core'

import { simulationStatusEnum, simulationTypeEnum } from './enums'
import { userTable } from './user'

export const simulationTable = pgTable('simulations', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  name: varchar('name').notNull(),
  status: simulationStatusEnum('status').notNull().default(SimulationStatus.PENDING),
  createdById: uuid('created_by_id')
    .notNull()
    .references(() => userTable.id),
  type: simulationTypeEnum('type').notNull(),
  fromDate: timestamp('from_date', {
    withTimezone: true,
    mode: 'string',
  })
    .notNull(),
  toDate: timestamp('to_date', {
    withTimezone: true,
    mode: 'string',
  })
    .notNull(),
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

export const simulationRelations = relations(simulationTable, ({ one }) => ({
  createdBy: one(userTable, {
    fields: [simulationTable.createdById],
    references: [userTable.id],
  }),
}))

export type Simulation = typeof simulationTable.$inferSelect

export type SimulationInput = typeof simulationTable.$inferInsert
