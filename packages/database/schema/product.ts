import { Priority } from 'domain-clean/enums'
import { relations } from 'drizzle-orm'
import {
  pgTable,
  timestamp,
  uuid,
  varchar,
  boolean,
  integer,
  text,
  serial,
  doublePrecision,
} from 'drizzle-orm/pg-core'

import { complementaryGroupToProductTable } from './complementary-group-to-product'
import {
  unitOfMeasureEnum,
  priorityEnum,
  distributionChannelEnum,
  ageSegmentEnum,
  sizingModelEnum,
} from './enums'
import { familyTable } from './family'
import { foodCategoryMealTypeTupleToProductsTable } from './food-category-meal-type-to-products'
import { internalSkuTable } from './internal-sku'
import { productDescriptionTable } from './product-description'
import { substituteGroupToProductTable } from './substitute-group-to-product'

export const productTable = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  displayId: serial('display_id').notNull().unique(),
  familyId: uuid('family_id')
    .notNull()
    .references(() => familyTable.id),
  name: varchar('name').notNull(),
  unitOfMeasure: unitOfMeasureEnum('unit_of_measure').notNull().default('GRAM'),
  priority: priorityEnum('priority').notNull().default(Priority.NORMAL),
  channels: distributionChannelEnum('channel').array().notNull().default([]),
  dailyLimit: integer('daily_limit'),
  applyBasket: boolean('apply_basket').notNull().default(false),
  appliesSnack: boolean('applies_snack').notNull().default(false),
  ageSegments: ageSegmentEnum('age_segments').array(),
  rationsPerThousand: integer('rations_per_thousand').notNull().default(0),
  recoveryRate: doublePrecision('recovery_rate'),
  requiresSize: boolean('requires_size').notNull().default(false),
  isUnit: boolean('is_unit').notNull().default(true),
  isShared: boolean('is_shared').notNull().default(false),
  consumptionAmount: integer('consumption_amount'),
  daysInterval: integer('days_interval'),
  beneficiariesCount: integer('beneficiaries_count'),
  sizingModel: sizingModelEnum('sizing_model'),
  isActive: boolean('is_active').default(true).notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
  deletedBy: uuid('deleted_by'),
  deletedReason: text('deleted_reason'),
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

export const productRelations = relations(productTable, ({ one, many }) => ({
  family: one(familyTable, {
    fields: [productTable.familyId],
    references: [familyTable.id],
  }),
  descriptions: many(productDescriptionTable),
  foodCategoryMealTypeTupleToProducts: many(foodCategoryMealTypeTupleToProductsTable),
  internalSkus: many(internalSkuTable),
  substituteGroupToProducts: many(substituteGroupToProductTable),
  complementaryGroupToProducts: many(complementaryGroupToProductTable),
}))

export type Product = typeof productTable.$inferSelect

export type ProductInput = typeof productTable.$inferInsert

export type ProductUpdate = Partial<ProductInput> & { id: string }

export type ProductField = keyof Omit<
  Product,
  'id' | 'createdAt' | 'updatedAt' | 'deletedAt' | 'deletedBy' | 'deletedReason'
>
