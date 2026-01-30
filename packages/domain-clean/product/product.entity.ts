import { z } from 'zod'

import { Description } from '../description/description.entity'
import { AgeSegment, DistributionChannel, Priority, UnitOfMeasure, SizingModel } from '../enums'
import { Family as FamilyEntity } from '../family/family.entity'
import { FoodCategoryMealTypeTupleToProduct } from '../food-category-meal-type-tuple-to-product/food-category-meal-type-tuple-to-product.entity'
import { InternalSku as InternalSkuEntity } from '../internal-sku/internal-sku.entity'
import { ComplementaryGroupToProduct as ComplementaryGroupToProductEntity } from './complementary-group-to-product.entity'
import { SubstituteGroupToProduct as SubstituteGroupToProductEntity } from './substitute-group-to-product.entity'

export type ProductWithRelations = z.infer<typeof ProductSchema>

export const ProductSchema = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  familyId: z.string().uuid(),
  name: z.string().min(1),
  unitOfMeasure: z.nativeEnum(UnitOfMeasure),
  priority: z.nativeEnum(Priority),
  channels: z.array(z.nativeEnum(DistributionChannel)),
  dailyLimit: z.number().int().nullable(),
  applyBasket: z.boolean(),
  appliesSnack: z.boolean(),
  ageSegments: z.array(z.nativeEnum(AgeSegment)).nullable(),
  rationsPerThousand: z.number().int(),
  recoveryRate: z.number().min(0).nullable(),
  requiresSize: z.boolean(),
  isUnit: z.boolean(),
  isShared: z.boolean(),
  consumptionAmount: z.number().int().nullable(),
  daysInterval: z.number().int().nullable(),
  beneficiariesCount: z.number().int().nullable(),
  sizingModel: z.nativeEnum(SizingModel).nullable(),
  isActive: z.boolean(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().uuid().nullable(),
  deletedReason: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  family: z.lazy(() => z.instanceof(FamilyEntity)).nullable(),
  descriptions: z.array(z.instanceof(Description)).optional().default([]),
  foodCategoryMealTypeTupleToProducts: z
    .array(z.instanceof(FoodCategoryMealTypeTupleToProduct))
    .optional()
    .default([]),
  internalSkus: z
    .lazy(() => z.array(z.instanceof(InternalSkuEntity)))
    .optional()
    .default([]),
  substituteGroupToProducts: z
    .lazy(() => z.array(z.instanceof(SubstituteGroupToProductEntity)))
    .optional()
    .default([]),
  complementaryGroupToProducts: z
    .lazy(() => z.array(z.instanceof(ComplementaryGroupToProductEntity)))
    .optional()
    .default([]),
})

export class Product {
  constructor(private readonly _data: z.infer<typeof ProductSchema>) {
    const validatedData = ProductSchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get familyId() {
    return this._data.familyId
  }

  get name() {
    return this._data.name
  }

  get unitOfMeasure() {
    return this._data.unitOfMeasure
  }

  get priority() {
    return this._data.priority
  }

  get channels() {
    return this._data.channels
  }

  get dailyLimit() {
    return this._data.dailyLimit
  }

  get applyBasket() {
    return this._data.applyBasket
  }

  get appliesSnack() {
    return this._data.appliesSnack
  }

  get ageSegments() {
    return this._data.ageSegments
  }

  get rationsPerThousand() {
    return this._data.rationsPerThousand
  }

  get recoveryRate() {
    return this._data.recoveryRate
  }

  get requiresSize() {
    return this._data.requiresSize
  }

  get isUnit() {
    return this._data.isUnit
  }

  get isShared() {
    return this._data.isShared
  }

  get consumptionAmount() {
    return this._data.consumptionAmount
  }

  get daysInterval() {
    return this._data.daysInterval
  }

  get beneficiariesCount() {
    return this._data.beneficiariesCount
  }

  get sizingModel() {
    return this._data.sizingModel
  }

  get isActive() {
    return this._data.isActive
  }

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get deletedAt() {
    return this._data.deletedAt
  }

  get deletedBy() {
    return this._data.deletedBy
  }

  get deletedReason() {
    return this._data.deletedReason
  }

  get family() {
    return this._data.family
  }

  get descriptions() {
    return this._data.descriptions
  }

  get foodCategoryMealTypeTupleToProducts() {
    return this._data.foodCategoryMealTypeTupleToProducts
  }

  get internalSkus() {
    return this._data.internalSkus
  }

  get substituteGroupToProducts() {
    return this._data.substituteGroupToProducts
  }

  get complementaryGroupToProducts() {
    return this._data.complementaryGroupToProducts
  }

  toObject() {
    return this._data
  }
}
