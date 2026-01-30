import { z } from 'zod'

import { AssignmentModel, Gender } from '../enums'
import { Product as ProductEntity } from '../product/product.entity'

// tipamos por compatibilidad con schema
type FamilyData = {
  id: string
  displayId: number
  name: string
  isFood: boolean
  description: string | null
  recoveryRate: number | null
  assignmentModel: AssignmentModel | null
  requiresSize: boolean
  payrollQuestion: boolean
  minAge: number | null
  maxAge: number | null
  gender: Gender | null
  isActive: boolean
  deletedAt: string | null
  deletedBy: string | null
  deletedReason: string | null
  createdAt: string
  updatedAt: string
  products?: ProductEntity[] // opcional para compatibilidad con schema
}

export type FamilyWithRelations = z.infer<typeof FamilySchema>

export const FamilySchema: z.ZodType<FamilyData> = z.object({
  id: z.string().uuid(),
  displayId: z.number().int().nonnegative(),
  name: z.string().min(1),
  isFood: z.boolean(),
  description: z.string().nullable(),
  recoveryRate: z.number().min(0).nullable(),
  assignmentModel: z.nativeEnum(AssignmentModel).nullable(),
  requiresSize: z.boolean(),
  payrollQuestion: z.boolean(),
  minAge: z.number().int().min(0).nullable(),
  maxAge: z.number().int().min(0).nullable(),
  gender: z.nativeEnum(Gender).nullable(),
  isActive: z.boolean(),
  deletedAt: z.string().nullable(),
  deletedBy: z.string().nullable(),
  deletedReason: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  products: z
    .lazy(() => z.array(z.instanceof(ProductEntity)))
    .optional()
    .default([]),
})

export class Family {
  constructor(private readonly _data: FamilyData) {
    const validatedData = FamilySchema.parse(_data)
    this._data = validatedData
  }

  get id() {
    return this._data.id
  }

  get name() {
    return this._data.name
  }

  get isFood() {
    return this._data.isFood
  }

  get description() {
    return this._data.description
  }

  get recoveryRate() {
    return this._data.recoveryRate
  }

  get isActive() {
    return this._data.isActive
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

  get createdAt() {
    return this._data.createdAt
  }

  get updatedAt() {
    return this._data.updatedAt
  }

  get assignmentModel() {
    return this._data.assignmentModel
  }

  get requiresSize() {
    return this._data.requiresSize
  }

  get payrollQuestion() {
    return this._data.payrollQuestion
  }

  get minAge() {
    return this._data.minAge
  }

  get maxAge() {
    return this._data.maxAge
  }

  get gender() {
    return this._data.gender
  }

  get products() {
    return this._data.products || []
  }

  toObject() {
    return this._data
  }
}
