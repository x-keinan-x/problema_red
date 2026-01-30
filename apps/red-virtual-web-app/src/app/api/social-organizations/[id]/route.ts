import { getSocialOrganizationUseCase } from 'domain-clean/social-organization/use-cases/get-social-organization.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const socialOrganization = await getSocialOrganizationUseCase(params.id)

    const response = convertToPlainObject(socialOrganization)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
