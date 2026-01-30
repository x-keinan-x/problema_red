import { getCountByAdjustmentTypeUseCase } from 'domain-clean/requires-selection-item-adjustment/use-cases/get-count-by-adjustment-type.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(
  request: Request,
  { params }: { params: { requiresSelectionItemId: string } },
) {
  try {
    const { requiresSelectionItemId } = params
    const { countPositive, countNegative } =
      await getCountByAdjustmentTypeUseCase(requiresSelectionItemId)

    const countsPlain = convertToPlainObject({
      countPositive,
      countNegative,
    })

    return NextResponse.json(countsPlain, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
