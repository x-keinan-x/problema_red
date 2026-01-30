import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, text } from 'drizzle-orm/pg-core'

import { recoveryRateExemptionRequestStatusEnum } from './enums'
import { exitDispatchGuideTable } from './exit-dispatch-guide'
import { userTable } from './user'

export const exitRecoveryRateExemptionRequestTable = pgTable('exit_recovery_rate_exemption_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  createdBy: uuid('created_by').references(() => userTable.id),
  status: recoveryRateExemptionRequestStatusEnum('status').notNull().default(RecoveryRateExemptionRequestStatus.PENDING),
  reason: text('reason'),
  exitDispatchGuideId: uuid('exit_dispatch_guide_id')
    .notNull()
    .references(() => exitDispatchGuideTable.id),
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

export const exitRecoveryRateExemptionRequestRelations = relations(exitRecoveryRateExemptionRequestTable, ({ one }) => ({
  createdByUser: one(userTable, {
    fields: [exitRecoveryRateExemptionRequestTable.createdBy],
    references: [userTable.id],
  }),
  exitDispatchGuide: one(exitDispatchGuideTable, {
    fields: [exitRecoveryRateExemptionRequestTable.exitDispatchGuideId],
    references: [exitDispatchGuideTable.id],
  }),
}))

export type ExitRecoveryRateExemptionRequest = typeof exitRecoveryRateExemptionRequestTable.$inferSelect

export type ExitRecoveryRateExemptionRequestInput = typeof exitRecoveryRateExemptionRequestTable.$inferInsert
