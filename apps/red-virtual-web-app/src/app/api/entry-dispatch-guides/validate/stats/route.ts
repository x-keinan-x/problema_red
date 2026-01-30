import { getValidateEntryDispatchGuideStatsUseCase } from 'domain-clean/entry-dispatch-guide/use-cases/get-validate-list-stats.use-case'
import { NextResponse } from 'next/server'
import { errorHandler, convertToPlainObject } from 'utils'

export async function GET() {
  try {
    const stats = await getValidateEntryDispatchGuideStatsUseCase()

    const response = convertToPlainObject(stats)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
