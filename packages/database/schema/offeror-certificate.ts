import { OfferorCertificateStatus } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import { pgTable, uuid, varchar, timestamp, serial } from 'drizzle-orm/pg-core'

import { offerorCertificateStatusEnum } from './enums/offeror-certificate-status'
import { offerorTable } from './offeror'
import { userTable } from './user'

export const offerorCertificateTable = pgTable('offeror_certificates', {
  id: uuid('id').primaryKey().defaultRandom(),
  offerorId: uuid('offeror_id')
    .notNull()
    .references(() => offerorTable.id),
  createdBy: uuid('created_by')
    .notNull()
    .references(() => userTable.id),
  status: offerorCertificateStatusEnum('status').notNull().default(OfferorCertificateStatus.PENDING),
  fileUrl: varchar('file_url').notNull(),
  certificateNumber: serial('certificate_number').notNull().unique(),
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

export const offerorCertificateRelations = relations(
  offerorCertificateTable,
  ({ one }) => ({
    offeror: one(offerorTable, {
      fields: [offerorCertificateTable.offerorId],
      references: [offerorTable.id],
    }),
    createdByUser: one(userTable, {
      fields: [offerorCertificateTable.createdBy],
      references: [userTable.id],
    }),
  })
)

export type OfferorCertificate = typeof offerorCertificateTable.$inferSelect

export type OfferorCertificateInput = typeof offerorCertificateTable.$inferInsert

export type OfferorCertificateUpdate = Partial<OfferorCertificateInput> & { id: string }
