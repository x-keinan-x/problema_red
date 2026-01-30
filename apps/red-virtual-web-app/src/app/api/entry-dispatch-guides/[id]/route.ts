import { getEntryDispatchGuideByIdUseCase } from 'domain-clean/entry-dispatch-guide/use-cases/get-by-id.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const entryDispatchGuide = await getEntryDispatchGuideByIdUseCase({
      id,
      includeRelations: {
        offeror: true,
        offerorStore: true,
      },
    })

    if (!entryDispatchGuide) {
      return NextResponse.json({ message: 'Guía de despacho no encontrada' }, { status: 404 })
    }

    const entryDispatchGuideResponse = convertToPlainObject(entryDispatchGuide)

    return NextResponse.json(entryDispatchGuideResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
