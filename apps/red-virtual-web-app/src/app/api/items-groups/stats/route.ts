import { getItemsGroupStatsUseCase } from 'domain-clean/items-group/use-cases/get-items-groups-stats.use-case'
import { NextResponse } from 'next/server'
import { errorHandler, convertToPlainObject } from 'utils'

export async function GET() {
  try {
    const stats = await getItemsGroupStatsUseCase()

    const response = convertToPlainObject(stats)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
