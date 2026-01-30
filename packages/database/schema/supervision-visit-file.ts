import { relations } from 'drizzle-orm'
import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core'

import { supervisionVisitTable } from './supervision-visit'

export const supervisionVisitFileTable = pgTable('supervision_visit_files', {
  id: uuid('id').primaryKey().defaultRandom(),
  supervisionVisitId: uuid('supervision_visit_id')
    .notNull()
    .references(() => supervisionVisitTable.id, { onDelete: 'restrict' }),
  fileUrl: text('file_url').notNull(),
  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
})

export const supervisionVisitFileRelations = relations(supervisionVisitFileTable, ({ one }) => ({
  supervisionVisit: one(supervisionVisitTable, {
    fields: [supervisionVisitFileTable.supervisionVisitId],
    references: [supervisionVisitTable.id],
  }),
}))

export type SupervisionVisitFile = typeof supervisionVisitFileTable.$inferSelect

export type SupervisionVisitFileInput = typeof supervisionVisitFileTable.$inferInsert
