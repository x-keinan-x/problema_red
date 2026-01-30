import { processConsumptionGuidesUseCase } from 'domain-clean/center-consumption-guide/use-cases/process-consumption-guides.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function POST(request: Request) {
  try {
    const auth = request.headers.get('authorization')
    if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
      return new Response('Unauthorized', { status: 401 })
    }

    const result = await processConsumptionGuidesUseCase()

    const response = convertToPlainObject(result)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
