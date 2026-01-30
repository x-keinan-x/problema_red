import { createCenterOfferUseCase } from 'domain-clean/center-offer/use-cases'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const result = await createCenterOfferUseCase(body)

    const response = convertToPlainObject(result)

    return NextResponse.json(response, { status: 201 })
  } catch (e) {
    return errorHandler(e)
  }
}
