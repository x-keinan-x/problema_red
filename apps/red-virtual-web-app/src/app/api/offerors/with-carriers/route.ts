import { listOfferorsWithCarriersUseCase } from 'domain-clean/offeror/use-cases/list-with-carriers.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET() {
  try {
    const offerorsWithCarriers = await listOfferorsWithCarriersUseCase()

    return NextResponse.json(offerorsWithCarriers.map(convertToPlainObject), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
