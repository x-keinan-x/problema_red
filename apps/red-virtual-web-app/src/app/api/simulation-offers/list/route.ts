import { ListSimulationOffersQuerySchema } from 'domain-clean/simulation-offer/_schemas/list-simulation-offers-query.schema'
import { listSimulationOffersBySimulationIdUseCase } from 'domain-clean/simulation-offer/use-cases/list-by-simulation-id.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const searchParamsObj = Object.fromEntries(searchParams.entries())

    const result = ListSimulationOffersQuerySchema.safeParse(searchParamsObj)

    if (!result.success) {
      return NextResponse.json(
        {
          message: 'Invalid query parameters',
          errors: result.error.format(),
        },
        { status: 400 },
      )
    }

    const simulationOffers = await listSimulationOffersBySimulationIdUseCase(result.data.simulationId)

    return NextResponse.json(convertToPlainObject(simulationOffers), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
