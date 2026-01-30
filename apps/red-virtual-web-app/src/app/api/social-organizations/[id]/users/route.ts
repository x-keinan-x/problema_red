import {
  listUsersBySocialOrganizationUseCase
} from 'domain-clean/user-social-organization/use-cases'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const users = await listUsersBySocialOrganizationUseCase({ socialOrganizationId: params.id })

    const response = convertToPlainObject(users)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
