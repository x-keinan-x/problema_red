import { relations } from 'drizzle-orm'
import { pgTable, uuid, boolean, timestamp, text, serial, varchar } from 'drizzle-orm/pg-core'

import { priorityEnum } from './enums'
import { offerorStoreTable } from './offeror-store'

export const recursiveModelTable = pgTable('recursive_models', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  name: varchar('name').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  isDefault: boolean('is_default').notNull().default(false),
  priorities: priorityEnum('priorities').array().notNull().default([]),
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

export const recursiveModelRelations = relations(recursiveModelTable, ({ many }) => ({
  offerorStores: many(offerorStoreTable),
}))

export type RecursiveModel = typeof recursiveModelTable.$inferSelect

export type RecursiveModelInput = typeof recursiveModelTable.$inferInsert

export type RecursiveModelUpdate = Partial<RecursiveModelInput> & { id: string }
