import { getUserDetailUseCase } from 'domain-clean/user/use-cases'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userDetail = await getUserDetailUseCase(params.id)

    const response = convertToPlainObject(userDetail)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
