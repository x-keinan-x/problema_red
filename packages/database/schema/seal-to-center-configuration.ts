import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, unique, text } from 'drizzle-orm/pg-core'

import { centerConfigurationTable } from './center-configuration'
import { sealTable } from './seal'

export const sealToCenterConfigurationTable = pgTable(
  'seal_to_center_configuration',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    centerConfigurationId: uuid('center_configuration_id')
      .notNull()
      .references(() => centerConfigurationTable.id, { onDelete: 'cascade' }),
    sealId: uuid('seal_id')
      .notNull()
      .references(() => sealTable.id, { onDelete: 'cascade' }),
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
    deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
    deletedBy: uuid('deleted_by'),
    deletedReason: text('deleted_reason'),
  },
  (table) => ({
    sealCenterConfigurationUnique: unique().on(table.sealId, table.centerConfigurationId),
  }),
)

export const sealToCenterConfigurationRelations = relations(
  sealToCenterConfigurationTable,
  ({ one }) => ({
    seal: one(sealTable, {
      fields: [sealToCenterConfigurationTable.sealId],
      references: [sealTable.id],
    }),
    centerConfiguration: one(centerConfigurationTable, {
      fields: [sealToCenterConfigurationTable.centerConfigurationId],
      references: [centerConfigurationTable.id],
    }),
  }),
)

export type SealToCenterConfiguration = typeof sealToCenterConfigurationTable.$inferSelect

export type SealToCenterConfigurationInput = typeof sealToCenterConfigurationTable.$inferInsert

export type SealToCenterConfigurationUpdate = Partial<SealToCenterConfigurationInput> & { id: string }
