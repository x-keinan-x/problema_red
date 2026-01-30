import { getCenterOfferBySupplyRequestIdUseCase } from 'domain-clean/center-offer/use-cases/get-by-supply-request-id.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { centerSupplyRequestId: string } }
) {
  try {
    const { centerSupplyRequestId } = params
    const centerOffer = await getCenterOfferBySupplyRequestIdUseCase(centerSupplyRequestId)

    if (!centerOffer) {
      return NextResponse.json({ message: 'Oferta no encontrada' }, { status: 404 })
    }

    const response = convertToPlainObject(centerOffer)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
