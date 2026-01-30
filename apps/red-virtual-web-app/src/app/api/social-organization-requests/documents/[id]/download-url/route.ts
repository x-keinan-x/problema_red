import { getSocialOrganizationDocumentDownloadUrlUseCase } from 'domain-clean/social-organization-document/use-cases/get-download-url.use-case'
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
        { error: 'ID de documento requerido' },
        { status: 400 }
      )
    }

    const result = await getSocialOrganizationDocumentDownloadUrlUseCase(id)

    const response = convertToPlainObject(result)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
