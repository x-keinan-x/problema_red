import { listPaginatedOfferItemsUseCase } from 'domain-clean/offer-item/use-cases/list-paginated.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page'))
    const pageSize = Number(searchParams.get('pageSize'))
    const offerId = searchParams.get('offerId') || undefined

    const data = await listPaginatedOfferItemsUseCase({
      page,
      pageSize,
      filters: {offerId},
    })

    const response = {
      offerItems: convertToPlainObject(data.offerItems),
      pagination: data.pagination,
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
