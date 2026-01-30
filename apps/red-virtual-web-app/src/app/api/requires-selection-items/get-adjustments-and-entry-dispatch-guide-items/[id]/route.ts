import { getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCase } from 'domain-clean/requires-selection-item/use-cases/get-adjustments-and-entry-dispatch-guide-items-by-requires-selection-item-id.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const response =
      await getAdjustmentsAndEntryDispatchGuideItemsByRequiresSelectionItemIdUseCase(id)

    const plainResponse = {
      requiresSelectionItemAdjustments:
        response.requiresSelectionItemAdjustments.map(convertToPlainObject),
      entryDispatchGuideItems: response.entryDispatchGuideItems.map(convertToPlainObject),
    }

    return NextResponse.json(plainResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
