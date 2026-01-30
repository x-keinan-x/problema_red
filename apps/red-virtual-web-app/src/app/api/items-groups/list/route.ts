import { listPaginatedItemsGroupsUseCase } from 'domain-clean/items-group/use-cases/list-paginated.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page') || '1')
    const pageSize = Number(searchParams.get('pageSize') || '10')
    const search = searchParams.get('search') || ''

    const response = await listPaginatedItemsGroupsUseCase({
      page,
      pageSize,
      filters: { search },
    })

    return NextResponse.json(
      convertToPlainObject({
        itemsGroups: response.itemsGroups.map((itemsGroup) => ({
          id: itemsGroup.id,
          name: itemsGroup.name,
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
