import { relations } from 'drizzle-orm'
import { pgTable, timestamp, uuid, serial, integer } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { exitDispatchGuideTypeEnum } from './enums'

export const exitDispatchGuideTable = pgTable('exit_dispatch_guides', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  centerId: uuid('center_id').references(() => centerTable.id),
  type: exitDispatchGuideTypeEnum('type').notNull(),
  guideNumber: integer('guide_number').notNull(),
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

export const exitDispatchGuideRelations = relations(exitDispatchGuideTable, ({ one }) => ({
  center: one(centerTable, {
    fields: [exitDispatchGuideTable.centerId],
    references: [centerTable.id],
  }),
}))

export type ExitDispatchGuide = typeof exitDispatchGuideTable.$inferSelect

export type ExitDispatchGuideInput = typeof exitDispatchGuideTable.$inferInsert

export type ExitDispatchGuideUpdate = Partial<ExitDispatchGuideInput> & { id: string }
