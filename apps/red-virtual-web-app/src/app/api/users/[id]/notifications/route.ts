import { listNotificationsByUserIdUseCase } from 'domain-clean/notification/use-cases'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const notifications = await listNotificationsByUserIdUseCase(id)

    const notificationsResponse = convertToPlainObject(notifications)

    return NextResponse.json(notificationsResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
