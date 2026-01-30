import { getCenterUseCase } from 'domain-clean/center/use-cases/get-center.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const center = await getCenterUseCase(params.id)

    const response = convertToPlainObject(center)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
