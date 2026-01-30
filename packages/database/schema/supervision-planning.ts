import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, date } from 'drizzle-orm/pg-core'

import { supervisionVisitTable } from './supervision-visit'
import { userTable } from './user'

export const supervisionPlanningTable = pgTable('supervision_plannings', {
  id: uuid('id').primaryKey().defaultRandom(),
  createdBy: uuid('created_by')
    .notNull()
    .references(() => userTable.id, { onDelete: 'restrict' }),
  approvedBy: uuid('approved_by').references(() => userTable.id, { onDelete: 'restrict' }),
  approvedAt: timestamp('approved_at', {
    withTimezone: true,
    mode: 'string',
  }),
  date: date('date', {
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
})

export const supervisionPlanningRelations = relations(
  supervisionPlanningTable,
  ({ one, many }) => ({
    createdBy: one(userTable, {
      fields: [supervisionPlanningTable.createdBy],
      references: [userTable.id],
    }),
    approvedBy: one(userTable, {
      fields: [supervisionPlanningTable.approvedBy],
      references: [userTable.id],
    }),
    supervisionVisits: many(supervisionVisitTable),
  }),
)

export type SupervisionPlanning = typeof supervisionPlanningTable.$inferSelect

export type SupervisionPlanningInput = typeof supervisionPlanningTable.$inferInsert
