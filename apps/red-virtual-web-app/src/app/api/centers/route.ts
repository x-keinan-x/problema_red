import { ListCentersQuerySchema } from 'domain-clean/center/_schemas/list-centers-query.schema'
import { listPaginatedCentersUseCase } from 'domain-clean/center/use-cases/list-paginated.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const searchParamsObj = Object.fromEntries(searchParams.entries())

    const result = ListCentersQuerySchema.safeParse(searchParamsObj)

    if (!result.success) {
      return NextResponse.json(
        {
          message: 'Invalid query parameters',
          errors: result.error.format(),
        },
        { status: 400 },
      )
    }

    const data = await listPaginatedCentersUseCase({
      page: result.data.page,
      pageSize: result.data.pageSize,
      filters: {
        search: result.data.search || undefined,
        priority: result.data.priorities,
        pickedUpDays: result.data.pickedUpDays,
        status: result.data.status,
        regions: result.data.regions,
        communes: result.data.communes,
        excludeCenterGroupId: result.data.excludeCenterGroupId,
      },
      includeRelations: {
        socialOrganization: true,
      },
    })

    const response = {
      centers: data.centers.map((center) => convertToPlainObject(center)),
      pagination: {
        currentPage: data.pagination.currentPage,
        totalCount: data.pagination.totalCount,
        pageSize: result.data.pageSize,
      },
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
