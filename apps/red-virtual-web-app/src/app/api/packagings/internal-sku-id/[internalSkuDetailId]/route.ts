import { listPackagingsUseCase } from 'domain-clean/packaging/use-cases/list.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { internalSkuDetailId: string } },
) {
  try {
    const packagings = await listPackagingsUseCase({
      filters: { internalSkuDetailId: params.internalSkuDetailId },
    })

    return NextResponse.json(
      convertToPlainObject(
        packagings.map((packaging) => ({
          id: packaging.id,
          displayId: packaging.displayId,
          description: packaging.description,
          unitMeasure: packaging.unitMeasure,
          quantity: packaging.quantity,
          divisible: packaging.divisible,
        })),
      ),
      { status: 200 },
    )
  } catch (e) {
    return errorHandler(e)
  }
}
