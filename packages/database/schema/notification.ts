import { NotificationStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text } from 'drizzle-orm/pg-core'

import { notificationStatusEnum } from './enums'
import { userTable } from './user'

export const notificationTable = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => userTable.id, { onDelete: 'cascade' }),
  title: text('title').notNull(),
  content: text('content').notNull(),
  status: notificationStatusEnum('status').notNull().default(NotificationStatus.SENT),
  createdAt: timestamp('created_at', {
    withTimezone: true,
    mode: 'string',
  })
    .defaultNow()
    .notNull(),
})

export const notificationRelations = relations(notificationTable, ({ one }) => ({
  user: one(userTable, {
    fields: [notificationTable.userId],
    references: [userTable.id],
  }),
}))

export type Notification = typeof notificationTable.$inferSelect

export type NotificationInput = typeof notificationTable.$inferInsert

export type NotificationUpdate = Partial<NotificationInput> & { id: string }
