import { listEntryDispatchGuideItemUseCase } from 'domain-clean/entry-dispatch-guide-item/use-cases/list.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id') || undefined
    const itemsGroupId = searchParams.get('itemsGroupId') || undefined

    const response = await listEntryDispatchGuideItemUseCase({
      filters: { entryDispatchGuideId: id, itemsGroupId },
      includeRelations: {
        packaging: true,
        internalSku: true,
        internalSkuDetail: true,
      },
    })

    return NextResponse.json(convertToPlainObject(response), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
