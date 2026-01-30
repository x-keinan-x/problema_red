import {
  dbClient,
  eq,
  sql,
  and,
  isNull,
  arrayOverlaps,
  notInArray,
  inArray,
  buildSubstituteGroupToProduct,
  buildComplementaryGroupToProduct,
} from 'database'
import {
  AgeSegment,
  DistributionChannel,
  Priority,
  UnitOfMeasure,
  FamilyType,
  SizingModel,
} from 'domain-clean/enums'
import { Product as ProductEntity } from 'domain-clean/product/product.entity'

import {
  productTable,
  Product as ProductSchema,
  ProductInput,
  ProductUpdate,
  Family,
  ProductDescription,
  Description,
  FoodCategoryMealTypeTupleToProducts,
  InternalSku,
  SubstituteGroupToProduct,
  ComplementaryGroupToProduct,
} from '../schema'
import { buildDescription } from './description.repository'
import { buildFamily } from './family.repository'
import { buildFoodCategoryMealTypeTupleToProduct } from './food-category-meal-type-tuple-to-products.repository'
import { buildInternalSku } from './internal-sku.repository'

type ProductWithRelationsData = ProductSchema & {
  family?: Family | null
  descriptions?: (ProductDescription & { description?: Description })[] | null
  foodCategoryMealTypeTupleToProducts?: FoodCategoryMealTypeTupleToProducts[] | null
  internalSkus?: InternalSku[] | null
  substituteGroupToProducts?: SubstituteGroupToProduct[] | null
  complementaryGroupToProducts?: ComplementaryGroupToProduct[] | null
}

export const buildProduct = (data: ProductWithRelationsData): ProductEntity => {
  return new ProductEntity({
    ...data,
    unitOfMeasure: data.unitOfMeasure as UnitOfMeasure,
    priority: data.priority as Priority,
    channels: data.channels as DistributionChannel[],
    ageSegments: data.ageSegments as AgeSegment[] | null,
    sizingModel: data.sizingModel as SizingModel | null,
    family: data.family ? buildFamily(data.family) : null,
    descriptions: data.descriptions
      ? data.descriptions
          .filter((productDesc) => productDesc.description)
          .map((productDesc) => buildDescription(productDesc.description!))
      : [],
    foodCategoryMealTypeTupleToProducts:
      data.foodCategoryMealTypeTupleToProducts?.map(buildFoodCategoryMealTypeTupleToProduct) || [],
    internalSkus: data.internalSkus?.map(buildInternalSku) || [],
    substituteGroupToProducts:
      data.substituteGroupToProducts?.map(buildSubstituteGroupToProduct) || [],
    complementaryGroupToProducts:
      data.complementaryGroupToProducts?.map(buildComplementaryGroupToProduct) || [],
  })
}

export class ProductRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: {
    name?: string
    familyId?: string | string[]
    priority?: Priority | Priority[]
    channels?: DistributionChannel[]
    familyType?: FamilyType
    isActive?: boolean
    isUnit?: boolean
    applyBasket?: boolean
    ageSegments?: AgeSegment[]
    includeDeleted?: boolean
    productIds?: string[]
    isFood?: boolean
    excludeProductIds?: string[]
  }) {
    const {
      name,
      familyId,
      priority,
      channels,
      familyType,
      isActive,
      isUnit,
      applyBasket,
      ageSegments,
      includeDeleted,
      productIds,
      isFood,
      excludeProductIds,
    } = filters ?? {}

    const whereClause = and(
      includeDeleted ? undefined : isNull(productTable.deletedAt),
      name ? sql`lower(${productTable.name}) like ${`%${name.toLowerCase()}%`}` : undefined,
      familyId
        ? Array.isArray(familyId)
          ? inArray(productTable.familyId, familyId)
          : eq(productTable.familyId, familyId)
        : undefined,
      priority
        ? Array.isArray(priority)
          ? inArray(productTable.priority, priority)
          : eq(productTable.priority, priority)
        : undefined,
      channels && channels.length > 0 ? arrayOverlaps(productTable.channels, channels) : undefined,
      isUnit !== undefined ? eq(productTable.isUnit, isUnit) : undefined,
      applyBasket !== undefined ? eq(productTable.applyBasket, applyBasket) : undefined,
      ageSegments && ageSegments.length > 0
        ? arrayOverlaps(productTable.ageSegments, ageSegments)
        : undefined,
      familyType === FamilyType.FOOD
        ? sql`${productTable.familyId} IN (select ${sql.identifier('id')} from ${sql.identifier('families')} where ${sql.identifier('is_food')} = true)`
        : familyType === FamilyType.NON_FOOD
          ? sql`${productTable.familyId} IN (select ${sql.identifier('id')} from ${sql.identifier('families')} where ${sql.identifier('is_food')} = false)`
          : undefined,
      isActive !== undefined ? eq(productTable.isActive, isActive) : undefined,
      productIds && productIds.length > 0 ? inArray(productTable.id, productIds) : undefined,
      isFood !== undefined
        ? sql`${productTable.familyId} IN (select ${sql.identifier('id')} from ${sql.identifier('families')} where ${sql.identifier('is_food')} = ${isFood})`
        : undefined,
      excludeProductIds && excludeProductIds.length > 0
        ? notInArray(productTable.id, excludeProductIds)
        : undefined,
    )

    return whereClause
  }

  async getById(
    id: string,
    includeRelations?: {
      family?: boolean
      descriptions?: boolean
      complementaryGroupToProducts?: boolean
      substituteGroupToProducts?: boolean
      foodCategoryMealTypeTupleToProducts?: boolean
      internalSkus?: boolean
    },
  ): Promise<ProductEntity | null> {
    const product = await this._context.query.productTable.findFirst({
      where: (product, { eq, isNull }) => and(eq(product.id, id), isNull(product.deletedAt)),
      with: {
        family: includeRelations?.family ? true : undefined,
        descriptions: includeRelations?.descriptions
          ? {
              with: {
                description: true,
              },
            }
          : undefined,
        complementaryGroupToProducts: includeRelations?.complementaryGroupToProducts
          ? true
          : undefined,
        substituteGroupToProducts: includeRelations?.substituteGroupToProducts ? true : undefined,
        foodCategoryMealTypeTupleToProducts: includeRelations?.foodCategoryMealTypeTupleToProducts
          ? {
              with: {
                foodCategoryMealTypeTuple: true,
              },
            }
          : undefined,
        internalSkus: includeRelations?.internalSkus ? true : undefined,
      },
    })

    return product ? buildProduct(product) : null
  }

  async list(params: {
    limit?: number
    offset?: number
    includeRelations?: {
      family?: boolean
      descriptions?: boolean
      foodCategoryMealTypeTupleToProducts?: boolean
      internalSkus?: boolean
    }
    filters?: {
      name?: string
      familyId?: string | string[]
      priority?: Priority | Priority[]
      channels?: DistributionChannel[]
      isUnit?: boolean
      applyBasket?: boolean
      ageSegments?: AgeSegment[]
      isActive?: boolean
      includeDeleted?: boolean
    }
  }): Promise<ProductEntity[]> {
    const { limit, offset, includeRelations, filters } = params

    const products = await this._context.query.productTable.findMany({
      limit,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (product, { desc }) => desc(product.createdAt),
      with: {
        family: includeRelations?.family ? true : undefined,
        descriptions: includeRelations?.descriptions
          ? {
              with: {
                description: true,
              },
            }
          : undefined,
        foodCategoryMealTypeTupleToProducts: includeRelations?.foodCategoryMealTypeTupleToProducts
          ? {
              with: {
                foodCategoryMealTypeTuple: true,
              },
            }
          : undefined,
        internalSkus: includeRelations?.internalSkus ? true : undefined,
      },
    })

    return products.map(buildProduct)
  }

  async listPaginated(params: {
    page: number
    pageSize: number
    filters?: {
      name?: string
      familyId?: string | string[]
      priority?: Priority | Priority[]
      channels?: DistributionChannel[]
      isUnit?: boolean
      applyBasket?: boolean
      ageSegments?: AgeSegment[]
      isActive?: boolean
      productIds?: string[]
      isFood?: boolean
      excludeProductIds?: string[]
    }
    includeRelations?: {
      family?: boolean
      descriptions?: boolean
      foodCategoryMealTypeTupleToProducts?: boolean
      internalSkus?: boolean
    }
  }): Promise<{
    products: ProductEntity[]
    totalCount: number
  }> {
    const { page, pageSize, filters, includeRelations } = params
    const offset = (page - 1) * pageSize

    const products = await this._context.query.productTable.findMany({
      limit: pageSize,
      offset,
      where: this.buildWhereClause(filters),
      orderBy: (product, { desc }) => [desc(product.createdAt)],
      with: {
        family: includeRelations?.family ? true : undefined,
        descriptions: includeRelations?.descriptions
          ? {
              with: {
                description: true,
              },
            }
          : undefined,
        foodCategoryMealTypeTupleToProducts: includeRelations?.foodCategoryMealTypeTupleToProducts
          ? {
              with: {
                foodCategoryMealTypeTuple: true,
              },
            }
          : undefined,
        internalSkus: includeRelations?.internalSkus ? true : undefined,
      },
    })

    const totalCount = await this.count({ filters })

    return {
      products: products.map(buildProduct),
      totalCount,
    }
  }

  async count(params: {
    filters?: {
      name?: string
      familyId?: string | string[]
      priority?: Priority | Priority[]
      channels?: DistributionChannel[]
      isUnit?: boolean
      applyBasket?: boolean
      ageSegments?: AgeSegment[]
      isActive?: boolean
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(productTable)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: ProductInput): Promise<ProductEntity> {
    const [product] = await this._context.insert(productTable).values(data).returning()

    if (!product) {
      throw new Error('Error creating product')
    }

    return buildProduct(product)
  }

  async update(params: ProductUpdate): Promise<ProductEntity> {
    const [product] = await this._context
      .update(productTable)
      .set(params)
      .where(eq(productTable.id, params.id))
      .returning()

    if (!product) {
      throw new Error('Product not found')
    }

    return buildProduct(product)
  }

  async softDelete(
    id: string,
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<boolean> {
    const result = await this._context
      .update(productTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(eq(productTable.id, id))

    return result.rowCount ? result.rowCount > 0 : false
  }

  async getProductMealTypes(
    productId: string,
  ): Promise<{ mealType: string; isPrimary: boolean }[]> {
    const product = await this._context.query.productTable.findFirst({
      where: (product, { eq }) => eq(product.id, productId),
      with: {
        foodCategoryMealTypeTupleToProducts: {
          with: {
            foodCategoryMealTypeTuple: true,
          },
        },
      },
    })

    if (!product?.foodCategoryMealTypeTupleToProducts) {
      return []
    }

    return product.foodCategoryMealTypeTupleToProducts.map((link) => ({
      mealType: link.foodCategoryMealTypeTuple?.mealType ?? '',
      isPrimary: link.isPrimary,
    }))
  }

  async getIdsByFamilyId(familyId: string): Promise<string[]> {
    const products = await this._context
      .select({ id: productTable.id })
      .from(productTable)
      .where(and(eq(productTable.familyId, familyId), isNull(productTable.deletedAt)))

    return products.map((product) => product.id)
  }

  async softDeleteMany(
    ids: string[],
    data: { deletedBy: string; deletedReason?: string | null },
  ): Promise<number> {
    const result = await this._context
      .update(productTable)
      .set({
        deletedAt: new Date().toISOString(),
        deletedBy: data.deletedBy,
        deletedReason: data.deletedReason ?? null,
      })
      .where(and(inArray(productTable.id, ids), isNull(productTable.deletedAt)))

    return result.rowCount || 0
  }
}
