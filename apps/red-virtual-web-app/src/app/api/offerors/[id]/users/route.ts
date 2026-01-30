import { listUsersByOfferorUseCase } from 'domain-clean/user-offeror/use-cases/list-by-offeror.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const users = await listUsersByOfferorUseCase({ offerorId: params.id })

    const response = convertToPlainObject(users)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
