import { listOfferorContactsUseCase } from 'domain-clean/offeror-contact/use-cases/list-by-offeror.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const contacts = await listOfferorContactsUseCase({
      offerorId: params.id,
    })

    const response = convertToPlainObject(contacts)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
