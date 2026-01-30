import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, unique } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { centerGroupTable } from './center-group'

export const centerToCenterGroupTable = pgTable(
  'center_to_center_groups',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    centerId: uuid('center_id').notNull().references(() => centerTable.id),
    centerGroupId: uuid('center_group_id').notNull().references(() => centerGroupTable.id),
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
  },
  (table) => ({
    centerIdCenterGroupIdUnique: unique().on(table.centerId, table.centerGroupId),
  }),
)

export const centerToCenterGroupRelations = relations(centerToCenterGroupTable, ({ one }) => ({
  center: one(centerTable, {
    fields: [centerToCenterGroupTable.centerId],
    references: [centerTable.id],
  }),
  centerGroup: one(centerGroupTable, {
    fields: [centerToCenterGroupTable.centerGroupId],
    references: [centerGroupTable.id],
  }),
}))

export type CenterToCenterGroup = typeof centerToCenterGroupTable.$inferSelect

export type CenterToCenterGroupInput = typeof centerToCenterGroupTable.$inferInsert
