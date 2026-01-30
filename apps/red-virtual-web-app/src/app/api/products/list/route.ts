import { listPaginatedProductsUseCase } from 'domain-clean/product/use-cases/list-paginated.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page') || '1')
    const pageSize = Number(searchParams.get('pageSize') || '10')
    const search = searchParams.get('search') || ''

    const response = await listPaginatedProductsUseCase({
      page,
      pageSize,
      filters: { name: search },
    })

    return NextResponse.json(
      convertToPlainObject({
        products: response.products.map((product) => ({
          id: product.id,
          name: product.name,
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
