import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text, varchar, serial } from 'drizzle-orm/pg-core'

import { entryDispatchGuideItemTable } from './entry-dispatch-guide-item'
import { familyTypeEnum, itemsGroupStatusEnum } from './enums'
import { userTable } from './user'

export const itemsGroupTable = pgTable('items_groups', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  createdBy: uuid('created_by').references(() => userTable.id),
  type: familyTypeEnum('type').notNull(),
  name: varchar('name').notNull(),
  status: itemsGroupStatusEnum('status').notNull(),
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
  deletedReason: text('deleted_reason'),
})

export const itemsGroupRelations = relations(itemsGroupTable, ({ many }) => ({
  entryDispatchGuideItems: many(entryDispatchGuideItemTable),
}))

export type ItemsGroup = typeof itemsGroupTable.$inferSelect

export type ItemsGroupInput = typeof itemsGroupTable.$inferInsert

export type ItemsGroupUpdate = Partial<ItemsGroupInput> & { id: string }
