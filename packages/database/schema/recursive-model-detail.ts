import { relations } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  boolean,
  timestamp,
  text,
  serial,
  doublePrecision,
} from 'drizzle-orm/pg-core'

import { recursiveModelTable } from './recursive-model'

export const recursiveModelDetailTable = pgTable('recursive_model_details', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  recursiveModelId: uuid('recursive_model_id')
    .notNull()
    .references(() => recursiveModelTable.id, { onDelete: 'cascade' }),
  distance: doublePrecision('distance').notNull(),
  notify: boolean('is_default').notNull().default(false),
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

export const recursiveModelDetailRelations = relations(recursiveModelDetailTable, ({ one }) => ({
  recursiveModel: one(recursiveModelTable, {
    fields: [recursiveModelDetailTable.recursiveModelId],
    references: [recursiveModelTable.id],
  }),
}))

export type RecursiveModelDetail = typeof recursiveModelDetailTable.$inferSelect

export type RecursiveModelDetailInput = typeof recursiveModelDetailTable.$inferInsert

export type RecursiveModelDetailUpdate = Partial<RecursiveModelDetailInput> & { id: string }
