import { relations } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  varchar,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core'

import { warehouseSublocationTable } from './warehouse-sublocation'

export const warehouseLocationTable = pgTable('warehouse_locations', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name').notNull(),
  abbreviation: varchar('abbreviation').notNull(),
  isActive: boolean('is_active').notNull().default(true),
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

export const warehouseLocationRelations = relations(warehouseLocationTable, ({ many }) => ({
  warehouseSublocations: many(warehouseSublocationTable),
}))

export type WarehouseLocation = typeof warehouseLocationTable.$inferSelect

export type WarehouseLocationInput = typeof warehouseLocationTable.$inferInsert
