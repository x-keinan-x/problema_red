import { pgTable, uuid, varchar, text, timestamp, serial } from 'drizzle-orm/pg-core'

import { communesEnum, regionEnum } from './enums'

export const zoneTable = pgTable('zones', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  name: varchar('name').notNull(),
  communes: communesEnum('communes').array().notNull().default([]),
  regions: regionEnum('regions').array().notNull().default([]),
  description: text('description'),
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

export type Zone = typeof zoneTable.$inferSelect

export type ZoneInput = typeof zoneTable.$inferInsert

export type ZoneUpdate = Partial<ZoneInput> & { id: string }
