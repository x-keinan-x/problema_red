import { AdjustmentType } from 'domain-clean/enums'
import { listInventoryAdjustmentReasonsUseCase } from 'domain-clean/inventory-adjustment-reason/use-cases/list.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const adjustmentType = searchParams.get('adjustmentType') as AdjustmentType
    const data = await listInventoryAdjustmentReasonsUseCase({
      filters: { adjustmentType },
    })

    const response = data.inventoryAdjustmentReasons.map((adjustmentReason) =>
      convertToPlainObject(adjustmentReason),
    )

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
