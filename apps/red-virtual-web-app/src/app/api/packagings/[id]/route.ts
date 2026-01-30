import { getPackagingsUseCase } from 'domain-clean/packaging/use-cases/get.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const packaging = await getPackagingsUseCase(params.id)

    return NextResponse.json(convertToPlainObject(packaging), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
