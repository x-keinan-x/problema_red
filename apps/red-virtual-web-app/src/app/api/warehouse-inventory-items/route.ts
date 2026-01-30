import { WarehouseInventoryItemRepository } from 'database'
import { ListWarehouseInventoryItemsQuerySchema } from 'domain-clean/warehouse-inventory-item/_schemas/list-warehouse-inventory-items-query.schema'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const searchParamsObj = Object.fromEntries(searchParams.entries())

    const result = ListWarehouseInventoryItemsQuerySchema.safeParse(searchParamsObj)

    if (!result.success) {
      return NextResponse.json(
        {
          message: 'Invalid query parameters',
          errors: result.error.format(),
        },
        { status: 400 },
      )
    }

    const warehouseInventoryItemRepository = new WarehouseInventoryItemRepository()

    const { warehouseInventoryItems, totalCount } =
      await warehouseInventoryItemRepository.listPaginated({
        page: result.data.page,
        pageSize: result.data.pageSize,
        filters: {
          search: result.data.search || undefined,
          withStock: result.data.withStock,
          familyTypes: result.data.familyTypes,
          channels: result.data.channels,
          excludeIds: result.data.excludeIds,
        },
        includeRelations: {
          SKU: true,
          entryDispatchGuideItem: true,
        },
      })

    const inventoryItems = warehouseInventoryItems.map((item) => ({
      id: item.id,
      skuGloss: item.SKU?.internalSkuDetail?.gloss ?? '-',
      productName: item.SKU?.product?.name ?? '-',
      dueDate: item.dueDate,
      availableQuantity: item.availableQuantity ?? 0,
      guideNumber: String(
        item.entryDispatchGuideItem?.entryDispatchGuide?.guideNumber ?? '-',
      ),
    }))

    const response = {
      inventoryItems: convertToPlainObject(inventoryItems),
      pagination: {
        currentPage: result.data.page,
        totalCount,
        pageSize: result.data.pageSize,
      },
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
