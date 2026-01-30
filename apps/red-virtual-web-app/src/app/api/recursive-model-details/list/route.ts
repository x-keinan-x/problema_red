import { listRecursiveModelDetailsUseCase } from 'domain-clean/recursive-model-detail/use-cases/list.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const recursiveModelId = searchParams.get('recursiveModelId') || ''

    const response = await listRecursiveModelDetailsUseCase({ filters: { recursiveModelId } })

    return NextResponse.json(convertToPlainObject(response.recursiveModelDetails), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
