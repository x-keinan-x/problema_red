import { OfferorInteractionLogRepository } from 'database'
import { NextRequest, NextResponse } from 'next/server'
import { verifyAuthentication, convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const user = await verifyAuthentication(request)
    if (!user) {
      return NextResponse.json({ message: 'No autorizado' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const offerorId = searchParams.get('offerorId')

    if (!offerorId) {
      return NextResponse.json(
        { message: 'offerorId es requerido' },
        { status: 400 }
      )
    }

    // Obtener interacciones del oferente
    const repository = new OfferorInteractionLogRepository()
    const interactions = await repository.list({
      filters: { offerorId },
      includeRelations: {
        registeredByUser: true,
      },
    })

    const plainInteractions = interactions.map(interaction => convertToPlainObject(interaction))

    return NextResponse.json(plainInteractions)
  } catch (e) {
    return errorHandler(e)
  }
}
