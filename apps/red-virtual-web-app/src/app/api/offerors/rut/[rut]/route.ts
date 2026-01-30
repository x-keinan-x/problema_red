import { getOfferorByRutUseCase } from 'domain-clean/offeror/use-cases/get-offeror-by-rut.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { rut: string } }) {
  try {
    const offeror = await getOfferorByRutUseCase({
      rut: params.rut,
      includeRelations: { stores: true },
    })

    const response = convertToPlainObject(offeror)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
