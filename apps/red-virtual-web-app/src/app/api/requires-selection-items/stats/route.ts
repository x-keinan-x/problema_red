import { getRequiresSelectionItemStatsUseCase } from 'domain-clean/requires-selection-item/use-cases/get-stats.use-case'
import { NextResponse } from 'next/server'
import { errorHandler, convertToPlainObject } from 'utils'

export async function GET() {
  try {
    const stats = await getRequiresSelectionItemStatsUseCase()

    const response = convertToPlainObject(stats)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
