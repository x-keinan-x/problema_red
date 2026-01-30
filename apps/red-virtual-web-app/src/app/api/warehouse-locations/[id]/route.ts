import { getWarehouseLocationDetailUseCase } from 'domain-clean/warehouse-location/use-cases/get-warehouse-location-detail.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const withdrawalDate = searchParams.get('withdrawalDate') || undefined

    const data = await getWarehouseLocationDetailUseCase(params.id, withdrawalDate)

    const response = data.map((sublocation) => ({
      sublocation: convertToPlainObject(sublocation.sublocation),
      warehouseInventoryItems: sublocation.warehouseInventoryItems.map((item) => convertToPlainObject(item)),
    }))

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
