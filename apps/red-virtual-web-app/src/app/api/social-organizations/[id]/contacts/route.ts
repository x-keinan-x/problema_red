import {
  listSocialOrganizationContactsUseCase
} from 'domain-clean/social-organization-contact/use-cases/list-by-social-organization.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const contacts = await listSocialOrganizationContactsUseCase({ socialOrganizationId: params.id })

    const response = convertToPlainObject(contacts)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
