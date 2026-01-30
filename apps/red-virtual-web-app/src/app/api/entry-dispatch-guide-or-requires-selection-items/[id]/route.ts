import { getEntryDispatchGuideOrRequiresSelectionItemByIdUseCase } from 'domain-clean/entry-dispatch-guide-item/use-cases/get-entry-dispatch-guide-or-requires-selection-item.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const { searchParams } = new URL(request.url)
    const requiresSelection = searchParams.get('requiresSelection') === 'true'

    const item = await getEntryDispatchGuideOrRequiresSelectionItemByIdUseCase({
      id,
      requiresSelection,
      includeRelations: {
        packaging: true,
        internalSku: true,
      },
    })

    if (!item) {
      return NextResponse.json({ message: 'Ítem no encontrado' }, { status: 404 })
    }

    return NextResponse.json(convertToPlainObject(item), {
      status: 200,
    })
  } catch (e) {
    return errorHandler(e)
  }
}
