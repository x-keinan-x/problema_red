import { listDescriptionsUseCase } from 'domain-clean/description/use-cases/list.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export const GET = async () => {
  try {
    const response = await listDescriptionsUseCase()

    return NextResponse.json(convertToPlainObject(response), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
