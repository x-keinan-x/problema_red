import { getFamilyByIdUseCase } from 'domain-clean/family/use-cases/get-by-id.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const family = await getFamilyByIdUseCase({ id })
    
    if (!family) {
      return NextResponse.json({ message: 'Familia no encontrada' }, { status: 404 })
    }

    const familyResponse = convertToPlainObject(family)

    return NextResponse.json(familyResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
