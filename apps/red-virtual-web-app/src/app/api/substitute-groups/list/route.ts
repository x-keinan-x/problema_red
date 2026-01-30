import { listSubstituteGroupsUseCase } from 'domain-clean/substitute-group/use-cases/list.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export const GET = async (request: NextRequest) => {
  try {
    const { searchParams } = new URL(request.url)
    const name = searchParams.get('name') || undefined

    const response = await listSubstituteGroupsUseCase({
      filters: { name },
    })

    return NextResponse.json(convertToPlainObject(response), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
