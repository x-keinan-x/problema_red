import { getOfferorUseCase } from 'domain-clean/offeror/use-cases/get-offeror.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const offeror = await getOfferorUseCase(params.id)

    const response = convertToPlainObject(offeror)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
