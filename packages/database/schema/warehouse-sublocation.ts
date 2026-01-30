import { relations } from 'drizzle-orm'
import {
  pgTable,
  uuid,
  varchar,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core'

import { warehouseInventoryItemTable } from './warehouse-inventory-item'
import { warehouseLocationTable } from './warehouse-location'

export const warehouseSublocationTable = pgTable('warehouse_sublocations', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name').notNull(),
  abbreviation: varchar('abbreviation').notNull(),
  isActive: boolean('is_active').notNull().default(true),
  warehouseLocationId: uuid('warehouse_location_id')
    .notNull()
    .references(() => warehouseLocationTable.id),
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

export const warehouseSublocationRelations = relations(warehouseSublocationTable, ({ one, many }) => ({
  warehouseLocation: one(warehouseLocationTable, {
    fields: [warehouseSublocationTable.warehouseLocationId],
    references: [warehouseLocationTable.id],
  }),
  warehouseInventoryItems: many(warehouseInventoryItemTable),
}))

export type WarehouseSublocation = typeof warehouseSublocationTable.$inferSelect

export type WarehouseSublocationInput = typeof warehouseSublocationTable.$inferInsert
