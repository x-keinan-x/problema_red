import { listUsersByOfferorStoreUseCase } from 'domain-clean/user-offeror-store/use-cases/list-by-offeror-store.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const users = await listUsersByOfferorStoreUseCase({ offerorStoreId: params.id })

    const response = convertToPlainObject(users)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
