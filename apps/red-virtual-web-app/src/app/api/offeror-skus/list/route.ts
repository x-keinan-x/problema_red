import { listPaginatedOfferorSkusUseCase } from 'domain-clean/offeror-sku/use-cases/list-paginated.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page') || '1')
    const pageSize = Number(searchParams.get('pageSize') || '10')
    const offerorId = searchParams.get('offerorId') || ''
    const search = searchParams.get('search') || ''

    const response = await listPaginatedOfferorSkusUseCase({
      page,
      pageSize,
      filters: { offerorId, search },
    })

    return NextResponse.json(
      convertToPlainObject({
        offerorSkus: response.offerorSkus.map((offerorSku) => ({
          id: offerorSku.id,
          code: offerorSku.code,
          internalSkuId: offerorSku.internalSkuId,
        })),
        pagination: {
          currentPage: page,
          totalCount: response.pagination.totalCount,
          pageSize,
        },
      }),
      { status: 200 },
    )
  } catch (e) {
    return errorHandler(e)
  }
}
