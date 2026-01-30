import { getInventoryAdjustmentGroupUseCase } from 'domain-clean/inventory-adjustment-group/use-cases/get.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { groupId: string } }) {
  try {
    const { groupId } = params

    const response = await getInventoryAdjustmentGroupUseCase(groupId, {
      inventoryAdjustments: true,
    })

    return NextResponse.json(
      convertToPlainObject(
        response?.inventoryAdjustments?.map((inventoryAdjustment) => ({
          id: inventoryAdjustment.id,
          displayId: inventoryAdjustment.displayId,
          quantity: inventoryAdjustment.quantity,
          inventoryAdjustmentReason: convertToPlainObject(
            inventoryAdjustment.inventoryAdjustmentReason,
          ),
          warehouseInventoryItem: inventoryAdjustment.warehouseInventoryItem,
        })),
      ),
      { status: 200 },
    )
  } catch (e) {
    return errorHandler(e)
  }
}
