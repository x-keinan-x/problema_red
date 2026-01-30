import { listFoodCategoryMealTypesByProductUseCase } from 'domain-clean/food-category-meal-type-tuple/use-cases'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const result = await listFoodCategoryMealTypesByProductUseCase(params.id)
    const response = convertToPlainObject(result)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
