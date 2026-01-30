import { listUsersByRolesUseCase } from 'domain-clean/user/use-cases'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const roles = searchParams.get('roles')?.split(',').map(Number) ?? []
    const { users } = await listUsersByRolesUseCase({ roles })
    const usersResponse = users.map(convertToPlainObject)

    return NextResponse.json(usersResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
