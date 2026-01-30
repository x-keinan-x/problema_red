import { relations, sql } from 'drizzle-orm'
import { pgTable, uuid, varchar, serial, timestamp, uniqueIndex } from 'drizzle-orm/pg-core'

import { complementaryGroupToProductTable } from './complementary-group-to-product'

export const complementaryGroupTable = pgTable('complementary_groups', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  name: varchar('name').notNull(),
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
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
  deletedBy: uuid('deleted_by'),
  deletedReason: varchar('deleted_reason'),
}, (table) => ({
  // Constraint único case-insensitive para nombres
  uniqueNameIdx: uniqueIndex('unique_complementary_group_name_idx').on(sql`LOWER(${table.name})`),
}))

export const complementaryGroupRelations = relations(complementaryGroupTable, ({ many }) => ({
  complementaryGroupToProducts: many(complementaryGroupToProductTable),
}))

export type ComplementaryGroup = typeof complementaryGroupTable.$inferSelect

export type ComplementaryGroupInput = typeof complementaryGroupTable.$inferInsert

export type ComplementaryGroupUpdate = Partial<ComplementaryGroupInput> & { id: string }

