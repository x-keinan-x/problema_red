import { pgTable, uuid, text, timestamp } from 'drizzle-orm/pg-core'

export const descriptionTable = pgTable('descriptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  label: text('label').notNull(),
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

export type Description = typeof descriptionTable.$inferSelect

export type DescriptionInput = typeof descriptionTable.$inferInsert
