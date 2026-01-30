import { CenterSupplyRequestStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, timestamp, integer, varchar, serial } from 'drizzle-orm/pg-core'

import { centerTable } from './center'
import { centerOfferTable } from './center-offer'
import { centerSupplyRequestStatusEnum, centerSupplyRequestTypeEnum, distributionChannelEnum } from './enums'
import { userTable } from './user'

export const centerSupplyRequestTable = pgTable('center_supply_requests', {
  id: uuid('id').primaryKey().defaultRandom(),
  centerId: uuid('center_id')
    .notNull()
    .references(() => centerTable.id),
  requestedBy: uuid('requested_by')
    .notNull()
    .references(() => userTable.id),
  type: centerSupplyRequestTypeEnum('type'),
  channel: distributionChannelEnum('channel'),
  daysCovered: integer('days_covered').notNull().default(0),
  displayId: serial('display_id').notNull().unique(),
  withdrawalDate: timestamp('withdrawal_date', {
    withTimezone: true,
    mode: 'string',
  })
    .notNull(),
  withdrawalTime: varchar('withdrawal_time').notNull(),
  status: centerSupplyRequestStatusEnum('status')
    .notNull()
    .default(CenterSupplyRequestStatus.PENDING),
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

export const centerSupplyRequestRelations = relations(centerSupplyRequestTable, ({ one }) => ({
  center: one(centerTable, {
    fields: [centerSupplyRequestTable.centerId],
    references: [centerTable.id],
  }),
  centerOffer: one(centerOfferTable, {
    fields: [centerSupplyRequestTable.id],
    references: [centerOfferTable.centerSupplyRequestId],
  }),
}))

export type CenterSupplyRequest = typeof centerSupplyRequestTable.$inferSelect

export type CenterSupplyRequestInput = typeof centerSupplyRequestTable.$inferInsert
