import { listPaginatedInternalSkuDetailsUseCase } from 'domain-clean/internal-sku/use-cases/list-paginated-detail.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page') || '1')
    const pageSize = Number(searchParams.get('pageSize') || '10')
    const search = searchParams.get('search') || ''

    const response = await listPaginatedInternalSkuDetailsUseCase({
      page,
      pageSize,
      filters: { search },
    })

    return NextResponse.json(
      convertToPlainObject({
        internalSkuDetails: response.internalSkuDetails.map((internalSku) => ({
          id: internalSku.id,
          gloss: internalSku.gloss,
          internalSkuId: internalSku.internalSkuId,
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
