import { getRequiresSelectionItemByIdUseCase } from 'domain-clean/requires-selection-item/use-cases/get-by-id.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const requiresSelectionItem = await getRequiresSelectionItemByIdUseCase({
      id,
      includeRelations: {
        internalSku: true,
        internalSkuDetail: true,
      },
    })

    if (!requiresSelectionItem) {
      return NextResponse.json(
        { message: 'Ítem que requiere selección no encontrado' },
        { status: 404 },
      )
    }

    const requiresSelectionItemResponse = convertToPlainObject(requiresSelectionItem)

    return NextResponse.json(requiresSelectionItemResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
