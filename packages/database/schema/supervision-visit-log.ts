import { relations } from 'drizzle-orm'
import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core'

import { supervisionVisitTable } from './supervision-visit'
import { userTable } from './user'

export const supervisionVisitLogTable = pgTable('supervision_visit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  supervisionVisitId: uuid('supervision_visit_id')
    .notNull()
    .references(() => supervisionVisitTable.id, { onDelete: 'restrict' }),
  name: text('name').notNull(),
  description: text('description'),
  byUser: uuid('by_user')
    .notNull()
    .references(() => userTable.id, { onDelete: 'restrict' }),
  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
})

export const supervisionVisitLogRelations = relations(supervisionVisitLogTable, ({ one }) => ({
  supervisionVisit: one(supervisionVisitTable, {
    fields: [supervisionVisitLogTable.supervisionVisitId],
    references: [supervisionVisitTable.id],
  }),
  user: one(userTable, {
    fields: [supervisionVisitLogTable.byUser],
    references: [userTable.id],
  }),
}))

export type SupervisionVisitLog = typeof supervisionVisitLogTable.$inferSelect

export type SupervisionVisitLogInput = typeof supervisionVisitLogTable.$inferInsert
