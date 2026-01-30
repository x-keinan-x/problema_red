import { getInventoryStatsUseCase } from 'domain-clean/warehouse-inventory-item/use-cases/get-inventory-stats.use-case'
import { NextResponse } from 'next/server'
import { errorHandler, convertToPlainObject } from 'utils'

export async function GET() {
  try {
    const stats = await getInventoryStatsUseCase()

    const response = convertToPlainObject(stats)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
