import { WarehouseInventoryItemRepository } from 'database'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const page = Number(searchParams.get('page')) || 1
    const pageSize = Number(searchParams.get('pageSize')) || 10

    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

    const { warehouseInventoryItems, totalCount } = await warehouseInventoryItemRepository.listPaginated({
      page,
      pageSize,
      filters: {
        warehouseSublocationIds: [params.id],
      },
      includeRelations: {
        SKU: true,
        entryDispatchGuideItem: true,
      },
    })

    const response = {
      warehouseInventoryItems: convertToPlainObject(warehouseInventoryItems),
      pagination: {
        currentPage: page,
        totalCount,
        pageSize,
      },
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
