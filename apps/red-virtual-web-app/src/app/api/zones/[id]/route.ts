import { getZoneUseCase } from 'domain-clean/zone/use-cases/get.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const zone = await getZoneUseCase(id)

    if (!zone) {
      return NextResponse.json({ message: 'Zona no encontrada' }, { status: 404 })
    }

    const zoneResponse = convertToPlainObject(zone)

    return NextResponse.json(zoneResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
