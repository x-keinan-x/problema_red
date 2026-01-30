import { listCenterGroupsUseCase } from 'domain-clean/center-group/use-cases/list.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET() {
  try {
    const centerGroups = await listCenterGroupsUseCase({
      filters: {
        isActive: [true],
      },
    })

    return NextResponse.json(convertToPlainObject(centerGroups), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
