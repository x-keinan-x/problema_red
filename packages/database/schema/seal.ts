import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, boolean, timestamp, text, serial } from 'drizzle-orm/pg-core'

import { sealToCenterConfigurationTable } from './seal-to-center-configuration'
import { sealToInternalSkuDetailTable } from './seal-to-internal-sku-detail'

export const sealTable = pgTable('seals', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  gloss: varchar('gloss').notNull(),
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
    .$onUpdate(() => new Date().toISOString()),
  deletedAt: timestamp('deleted_at', {
    withTimezone: true,
    mode: 'string',
  }),
  deletedBy: uuid('deleted_by'),
  deletedReason: text('deleted_reason'),
})

export const sealRelations = relations(sealTable, ({ many }) => ({
  sealToInternalSkuDetails: many(sealToInternalSkuDetailTable),
  sealToCenterConfigurations: many(sealToCenterConfigurationTable),
}))

export type Seal = typeof sealTable.$inferSelect

export type SealInput = typeof sealTable.$inferInsert

export type SealUpdate = Partial<SealInput> & { id: string }
