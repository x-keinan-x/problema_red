import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, text, integer } from 'drizzle-orm/pg-core'

import { entryDispatchGuideTable } from './entry-dispatch-guide'
import { containerMaterialEnum } from './enums'

export const materialTable = pgTable('materials', {
  id: uuid('id').primaryKey().defaultRandom(),
  entryDispatchGuideId: uuid('entry_dispatch_guide_id')
    .notNull()
    .references(() => entryDispatchGuideTable.id),
  containerMaterial: containerMaterialEnum('container_material').notNull(),
  quantity: integer('quantity').notNull(),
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

export const materialRelations = relations(materialTable, ({ one }) => ({
  entryDispatchGuide: one(entryDispatchGuideTable, {
    fields: [materialTable.entryDispatchGuideId],
    references: [entryDispatchGuideTable.id],
  }),
}))

export type Material = typeof materialTable.$inferSelect

export type MaterialInput = typeof materialTable.$inferInsert

export type MaterialUpdate = Partial<MaterialInput> & { id: string }
