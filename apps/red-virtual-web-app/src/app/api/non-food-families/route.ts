import { listNonFoodFamiliesUseCase } from 'domain-clean/family/use-cases/list-non-food.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET() {
  try {
    const nonFoodFamilies = await listNonFoodFamiliesUseCase()

    const response = convertToPlainObject(nonFoodFamilies)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
