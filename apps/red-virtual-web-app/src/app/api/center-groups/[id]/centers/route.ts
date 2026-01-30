import { ListCentersByGroupQuerySchema } from 'domain-clean/center-group/_schemas/list-centers-by-group-query.schema'
import { listPaginatedCentersByGroupUseCase } from 'domain-clean/center-group/use-cases/list-paginated-centers-by-group.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const searchParamsObj = Object.fromEntries(searchParams.entries())

    const result = ListCentersByGroupQuerySchema.safeParse(searchParamsObj)

    if (!result.success) {
      return NextResponse.json(
        {
          message: 'Invalid query parameters',
          errors: result.error.format(),
        },
        { status: 400 },
      )
    }

    const data = await listPaginatedCentersByGroupUseCase({
      centerGroupId: params.id,
      page: result.data.page,
      pageSize: result.data.pageSize,
      search: result.data.search,
      status: result.data.status,
      priority: result.data.priorities,
      pickedUpDays: result.data.pickedUpDays,
      regions: result.data.regions,
      communes: result.data.communes,
    })

    const response = {
      centers: data.centers.map((center) => convertToPlainObject(center)),
      pagination: data.pagination,
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
