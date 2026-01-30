import {
  ComplementaryGroupToProductRepository,
  ProductRepository,
  SubstituteGroupToProductRepository,
} from 'database/repositories'
import { NextRequest, NextResponse } from 'next/server'
import { errorHandler, convertToPlainObject } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page') || '1')
    const pageSize = Number(searchParams.get('pageSize') || '10')
    const search = searchParams.get('search') || ''
    const isFoodParam = searchParams.get('isFood')
    const substituteGroupId = searchParams.get('substituteGroupId') || undefined
    const complementaryGroupId = searchParams.get('complementaryGroupId') || undefined

    const productRepository = new ProductRepository()

    const excludeProductIds: string[] = []

    if (substituteGroupId) {
      const substituteGroupToProductRepository = new SubstituteGroupToProductRepository()

      const ids = await substituteGroupToProductRepository.getProductIdsByGroupId(substituteGroupId)
      excludeProductIds.push(...ids)
    }

    if (complementaryGroupId) {
      const complementaryGroupToProductRepository = new ComplementaryGroupToProductRepository()

      const ids =
        await complementaryGroupToProductRepository.getProductIdsByGroupId(complementaryGroupId)
      excludeProductIds.push(...ids)
    }

    // Determine isFood filter
    const isFood = isFoodParam === 'true' ? true : isFoodParam === 'false' ? false : undefined

    // Use repository with proper filters
    const result = await productRepository.listPaginated({
      page,
      pageSize,
      filters: {
        name: search,
        isActive: true,
        isFood,
        excludeProductIds,
      },
      includeRelations: {
        family: true,
      },
    })

    return NextResponse.json(
      convertToPlainObject({
        products: result.products.map((p) => ({
          id: p.id,
          name: p.name,
          familyName: p.family?.name || 'Sin familia',
        })),
        pagination: {
          currentPage: page,
          totalCount: result.totalCount,
          pageSize,
        },
      }),
      { status: 200 },
    )
  } catch (e) {
    return errorHandler(e)
  }
}
