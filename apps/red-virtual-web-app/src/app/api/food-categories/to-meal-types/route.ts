import { listFoodCategoryMealTypesWithCategoriesUseCase } from 'domain-clean/food-category-meal-type-tuple/use-cases'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET() {
  try {
    const result = await listFoodCategoryMealTypesWithCategoriesUseCase()
    const response = convertToPlainObject(result)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
