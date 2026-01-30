import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, text, boolean } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { supervisionPlanningTable } from './supervision-planning'
import { supervisionVisitFileTable } from './supervision-visit-file'
import { supervisionVisitLogTable } from './supervision-visit-log'
import { userTable } from './user'

export const supervisionVisitTable = pgTable('supervision_visits', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id, { onDelete: 'restrict' }),
  supervisionPlanningId: uuid('supervision_planning_id')
    .notNull()
    .references(() => supervisionPlanningTable.id, { onDelete: 'restrict' }),
  assignedUserId: uuid('assigned_user_id').references(() => userTable.id, { onDelete: 'restrict' }),
  scheduledAt: timestamp('scheduled_at', {
    withTimezone: true,
    mode: 'string',
  }),
  conductedAt: timestamp('conducted_at', {
    withTimezone: true,
    mode: 'string',
  }),
  findings: text('findings'),
  priorityChangeRequested: boolean('priority_change_requested').notNull().default(false),
  followUpRequired: boolean('follow_up_required').notNull().default(false),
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

export const supervisionVisitRelations = relations(supervisionVisitTable, ({ one, many }) => ({
  center: one(centerTable, {
    fields: [supervisionVisitTable.centerId],
    references: [centerTable.id],
  }),
  supervisionPlanning: one(supervisionPlanningTable, {
    fields: [supervisionVisitTable.supervisionPlanningId],
    references: [supervisionPlanningTable.id],
  }),
  assignedUser: one(userTable, {
    fields: [supervisionVisitTable.assignedUserId],
    references: [userTable.id],
  }),
  files: many(supervisionVisitFileTable),
  logs: many(supervisionVisitLogTable),
}))

export type SupervisionVisit = typeof supervisionVisitTable.$inferSelect

export type SupervisionVisitInput = typeof supervisionVisitTable.$inferInsert
