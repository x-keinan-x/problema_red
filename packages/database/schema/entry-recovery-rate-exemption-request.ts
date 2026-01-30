import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, text } from 'drizzle-orm/pg-core'

import { entryDispatchGuideTable } from './entry-dispatch-guide'
import { recoveryRateExemptionRequestStatusEnum } from './enums'
import { userTable } from './user'

export const entryRecoveryRateExemptionRequestTable = pgTable('entry_recovery_rate_exemption_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  createdBy: uuid('created_by').references(() => userTable.id),
  status: recoveryRateExemptionRequestStatusEnum('status').notNull().default(RecoveryRateExemptionRequestStatus.PENDING),
  reason: text('reason'),
  entryDispatchGuideId: uuid('entry_dispatch_guide_id')
    .notNull()
    .references(() => entryDispatchGuideTable.id),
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

export const entryRecoveryRateExemptionRequestRelations = relations(entryRecoveryRateExemptionRequestTable, ({ one }) => ({
  createdByUser: one(userTable, {
    fields: [entryRecoveryRateExemptionRequestTable.createdBy],
    references: [userTable.id],
  }),
  entryDispatchGuide: one(entryDispatchGuideTable, {
    fields: [entryRecoveryRateExemptionRequestTable.entryDispatchGuideId],
    references: [entryDispatchGuideTable.id],
  }),
}))

export type EntryRecoveryRateExemptionRequest = typeof entryRecoveryRateExemptionRequestTable.$inferSelect

export type EntryRecoveryRateExemptionRequestInput = typeof entryRecoveryRateExemptionRequestTable.$inferInsert
