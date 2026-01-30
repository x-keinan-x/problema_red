import { getEntryDispatchGuideItemByIdUseCase } from 'domain-clean/entry-dispatch-guide-item/use-cases/get-by-id.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const entryDispatchGuideItem = await getEntryDispatchGuideItemByIdUseCase({
      id,
      includeRelations: {
        packaging: true,
        internalSku: true,
      },
    })

    if (!entryDispatchGuideItem) {
      return NextResponse.json(
        { message: 'Ítem de guía de despacho no encontrado' },
        { status: 404 },
      )
    }

    const entryDispatchGuideItemResponse = convertToPlainObject(entryDispatchGuideItem)

    return NextResponse.json(entryDispatchGuideItemResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
