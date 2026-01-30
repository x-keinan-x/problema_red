import { 
  listSocialOrganizationDocumentsByRequestIdUseCase
} from 'domain-clean/social-organization-document/use-cases/list-by-request-id.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    if (!id) {
      return NextResponse.json(
        { error: 'ID de solicitud requerido' },
        { status: 400 }
      )
    }

    const documents = await listSocialOrganizationDocumentsByRequestIdUseCase(id)

    const response = convertToPlainObject(documents)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
