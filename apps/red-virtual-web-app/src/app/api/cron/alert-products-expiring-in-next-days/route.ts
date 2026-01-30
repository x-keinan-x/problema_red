import { notifyWarehouseInventoryItemsExpiringInNextDaysUseCase } from 'domain-clean/warehouse-inventory-item/use-cases/notify-expiring-in-next-days.use-case'
import { NextResponse } from 'next/server'
import { errorHandler } from 'utils'

export async function POST(request: Request) {
  try {
    const auth = request.headers.get('authorization')
    if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
      return new Response('Unauthorized', { status: 401 })
    }

    const response = await notifyWarehouseInventoryItemsExpiringInNextDaysUseCase()

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
