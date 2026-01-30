import { getRecoveryRateStatsUseCase } from 'domain-clean/internal-sku/use-cases'
import { NextResponse } from 'next/server'
import { errorHandler, convertToPlainObject } from 'utils'

export async function GET() {
  try {
    const stats = await getRecoveryRateStatsUseCase()

    const response = convertToPlainObject(stats)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
