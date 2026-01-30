import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  varchar,
  boolean,
  smallint,
  serial,
  doublePrecision,
} from 'drizzle-orm/pg-core'

import { assignmentModelEnum, genderEnum } from './enums'
import { productTable } from './product'

export const familyTable = pgTable('families', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  name: varchar('name').notNull(),
  isFood: boolean('is_food').notNull(),
  description: varchar('description'),
  recoveryRate: doublePrecision('recovery_rate').notNull(),
  assignmentModel: assignmentModelEnum('assignment_model'),
  requiresSize: boolean('requires_size').notNull().default(false),
  payrollQuestion: boolean('payroll_question').notNull().default(false), // Pregunta nómina
  minAge: smallint('min_age'),
  maxAge: smallint('max_age'),
  gender: genderEnum('gender'),
  isActive: boolean('is_active').default(true).notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
  deletedBy: uuid('deleted_by'),
  deletedReason: varchar('deleted_reason'),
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

export const familyRelations = relations(familyTable, ({ many }) => ({
  products: many(productTable),
}))

export type Family = typeof familyTable.$inferSelect

export type FamilyInput = typeof familyTable.$inferInsert

export type FamilyUpdate = Partial<FamilyInput> & { id: string }
