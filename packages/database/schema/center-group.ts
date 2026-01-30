import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, varchar, boolean } from 'drizzle-orm/pg-core'

import { centerToCenterGroupTable } from './center-to-center-group'
import { distributionChannelEnum } from './enums/distribution-channel'

export const centerGroupTable = pgTable('center_groups', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name').notNull(),
  distributionChannel: distributionChannelEnum('distribution_channel').notNull(),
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

export const centerGroupRelations = relations(centerGroupTable, ({ many }) => ({
  centerToCenterGroups: many(centerToCenterGroupTable),
}))

export type CenterGroup = typeof centerGroupTable.$inferSelect

export type CenterGroupInput = typeof centerGroupTable.$inferInsert
