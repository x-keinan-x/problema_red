import { listEntryDispatchGuideItemWithRequiresSelectionItemsUseCase } from 'domain-clean/entry-dispatch-guide-item/use-cases/list-with-requires-selection.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const entryDispatchGuideId = searchParams.get('entryDispatchGuideId') || undefined

    const response = await listEntryDispatchGuideItemWithRequiresSelectionItemsUseCase({
      filters: { entryDispatchGuideId },
      includeRelations: {
        packaging: true,
        internalSku: true,
        internalSkuDetail: true,
      },
    })

    const plainResponse = {
      entryDispatchGuideItems: response.entryDispatchGuideItems.map(convertToPlainObject),
      requiresSelectionItems: response.requiresSelectionItems.map(convertToPlainObject),
    }

    return NextResponse.json(plainResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
