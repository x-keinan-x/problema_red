import { listPaginatedSublocationsByLocationUseCase } from 'domain-clean/warehouse-sublocation/use-cases/list-paginated-by-location.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page')) || 1
    const pageSize = Number(searchParams.get('pageSize')) || 10

    const data = await listPaginatedSublocationsByLocationUseCase({
      warehouseLocationId: params.id,
      page,
      pageSize,
    })

    const response = {
      warehouseSublocations: convertToPlainObject(data.warehouseSublocations),
      pagination: data.pagination,
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
