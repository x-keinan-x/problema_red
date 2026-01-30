import { getOfferorStoreUseCase } from 'domain-clean/offeror-store/use-cases/get.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const offerorStore = await getOfferorStoreUseCase(params.id)

    const response = convertToPlainObject(offerorStore)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
