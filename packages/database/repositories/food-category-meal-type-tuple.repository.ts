import { dbClient, eq, sql, and, buildFoodCategoryMealTypeTupleToProduct } from 'database'
import { FoodCategory, MealType } from 'domain-clean/enums'
import { FoodCategoryMealTypeTuple as FoodCategoryMealTypeTupleEntity } from 'domain-clean/food-category-meal-type-tuple/food-category-meal-type-tuple.entity'

import {
  foodCategoryMealTypeTuple,
  FoodCategoryMealTypeTuple as FoodCategoryMealTypeTupleSchema,
  FoodCategoryMealTypeTupleInput,
  FoodCategoryMealTypeTupleUpdate,
  FoodCategoryMealTypeTupleToProducts,
} from '../schema'

type FoodCategoryMealTypeTupleWithRelations = FoodCategoryMealTypeTupleSchema & {
  foodCategoryMealTypeTupleToProducts?: FoodCategoryMealTypeTupleToProducts[] | null
}

export const buildFoodCategoryMealTypeTuple = (
  data: FoodCategoryMealTypeTupleWithRelations,
): FoodCategoryMealTypeTupleEntity => {
  return new FoodCategoryMealTypeTupleEntity({
    ...data,
    mealType: data.mealType as MealType,
    foodCategory: data.foodCategory as FoodCategory,
    foodCategoryMealTypeTupleToProducts: data.foodCategoryMealTypeTupleToProducts
      ? data.foodCategoryMealTypeTupleToProducts.map(buildFoodCategoryMealTypeTupleToProduct)
      : null,
  })
}

export class FoodCategoryMealTypeTupleRepository {
  private _context: typeof dbClient

  constructor() {
    this._context = dbClient
  }

  setContext(context: typeof dbClient) {
    this._context = context
  }

  private buildWhereClause(filters?: { mealType?: MealType }) {
    const { mealType } = filters ?? {}

    const whereClause = and(mealType ? eq(foodCategoryMealTypeTuple.mealType, mealType) : undefined)

    return whereClause
  }

  async getById(
    id: string,
    includeRelations?: {
      foodCategoryMealTypeTupleToProducts?: boolean
    },
  ): Promise<FoodCategoryMealTypeTupleEntity | null> {
    const foodCategoryMealTypeTuple = await this._context.query.foodCategoryMealTypeTuple.findFirst(
      {
        where: (table, { eq }) => eq(table.id, id),
        with: {
          foodCategoryMealTypeTupleToProducts: includeRelations?.foodCategoryMealTypeTupleToProducts
            ? true
            : undefined,
        },
      },
    )

    return foodCategoryMealTypeTuple
      ? buildFoodCategoryMealTypeTuple(foodCategoryMealTypeTuple)
      : null
  }

  async list(params: {
    limit?: number
    offset?: number
    includeRelations?: {
      foodCategoryMealTypeTupleToProducts?: boolean
    }
    filters?: {
      foodCategoryId?: string
      mealType?: MealType
    }
  }): Promise<FoodCategoryMealTypeTupleEntity[]> {
    const { limit, offset, includeRelations, filters } = params

    const foodCategoryMealTypeTuples = await this._context.query.foodCategoryMealTypeTuple.findMany(
      {
        limit,
        offset,
        where: this.buildWhereClause(filters),
        orderBy: (table, { asc }) => [asc(table.assignmentOrder)],
        with: {
          foodCategoryMealTypeTupleToProducts: includeRelations?.foodCategoryMealTypeTupleToProducts
            ? true
            : undefined,
        },
      },
    )

    return foodCategoryMealTypeTuples.map(buildFoodCategoryMealTypeTuple)
  }

  async getAll(includeRelations?: {
    foodCategoryMealTypeTupleToProducts?: boolean
  }): Promise<FoodCategoryMealTypeTupleEntity[]> {
    return this.list({
      includeRelations,
    })
  }

  async count(params: {
    filters?: {
      foodCategoryId?: string
      mealType?: MealType
    }
  }): Promise<number> {
    const [{ count }] = await this._context
      .select({ count: sql<number>`count(*)` })
      .from(foodCategoryMealTypeTuple)
      .where(this.buildWhereClause(params.filters))

    return Number(count)
  }

  async create(data: FoodCategoryMealTypeTupleInput): Promise<FoodCategoryMealTypeTupleEntity> {
    const [createdFoodCategoryMealTypeTuple] = await this._context
      .insert(foodCategoryMealTypeTuple)
      .values(data)
      .returning()

    if (!createdFoodCategoryMealTypeTuple) {
      throw new Error('Error creating food category to meal type')
    }

    return buildFoodCategoryMealTypeTuple(createdFoodCategoryMealTypeTuple)
  }

  async update(data: FoodCategoryMealTypeTupleUpdate): Promise<FoodCategoryMealTypeTupleEntity> {
    const [updatedFoodCategoryMealTypeTuple] = await this._context
      .update(foodCategoryMealTypeTuple)
      .set({ ...data })
      .where(eq(foodCategoryMealTypeTuple.id, data.id))
      .returning()

    if (!updatedFoodCategoryMealTypeTuple) {
      throw new Error('Error updating food category to meal type')
    }

    return buildFoodCategoryMealTypeTuple(updatedFoodCategoryMealTypeTuple)
  }

  async updateManyOrder(updates: FoodCategoryMealTypeTupleUpdate[]) {
    if (!this._context) throw new Error('Context not set')

    const valuesSql = sql.join(
      updates.map((u) => sql`(${u.id}::uuid, ${u.assignmentOrder}::smallint)`),
      sql`, `,
    )

    const result = await this._context.execute<FoodCategoryMealTypeTupleSchema>(
      sql`
      UPDATE ${foodCategoryMealTypeTuple} AS t
      SET assignment_order = v.assignment_order
      FROM (VALUES ${valuesSql}) AS v(id, assignment_order)
      WHERE t.id = v.id
      RETURNING t.*
    `,
    )

    return result.rows.map(buildFoodCategoryMealTypeTuple)
  }

  async delete(id: string): Promise<void> {
    await this._context
      .delete(foodCategoryMealTypeTuple)
      .where(eq(foodCategoryMealTypeTuple.id, id))
  }
}
