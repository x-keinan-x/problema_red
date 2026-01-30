import { getSocialOrganizationRequestUseCase } from 'domain-clean/social-organization-request/use-cases/get.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const socialOrganizationRequest = await getSocialOrganizationRequestUseCase(params.id)

    if (!socialOrganizationRequest) {
      return NextResponse.json({ error: 'Social organization request not found' }, { status: 404 })
    }

    const response = convertToPlainObject(socialOrganizationRequest)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
