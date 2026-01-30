import { getSupervisionVisitUseCase } from 'domain-clean/supervision/use-cases/get-visit.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const supervisionVisit = await getSupervisionVisitUseCase(params.id, {
      center: true,
      assignedUser: true,
    })

    const response = convertToPlainObject(supervisionVisit)

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
