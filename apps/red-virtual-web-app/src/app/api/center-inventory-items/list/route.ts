import { listPaginatedCenterInventoryItemsUseCase } from 'domain-clean/center-inventory-item/use-cases/list-paginated.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page'))
    const pageSize = Number(searchParams.get('pageSize'))
    const centerId = searchParams.get('centerId') || undefined
    const isFood = searchParams.get('isFood') === 'true'
    const isAssigned = searchParams.get('isAssigned') === 'true'

    const data = await listPaginatedCenterInventoryItemsUseCase({
      page,
      pageSize,
      filters: {centerId, isFood, isAssigned}
    })

    const response = {
      centerInventoryItems: convertToPlainObject(data.centerInventoryItems),
      pagination: data.pagination,
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
