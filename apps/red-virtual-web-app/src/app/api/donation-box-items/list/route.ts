import { listDonationBoxItemUseCase } from 'domain-clean/donation-box-item/use-cases/list.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'
import z from 'zod'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id') || undefined

    const idSchema = z.string().uuid()
    const parsed = idSchema.safeParse(id)
    if (!parsed.success) {
      return new Response(JSON.stringify({ message: 'Invalid or missing id (must be UUID)' }), {
        status: 400,
      })
    }
    const validId = parsed.data

    const response = await listDonationBoxItemUseCase({
      filters: { donationBoxId: validId },
      includeRelations: {
        internalSku: true,
        internalSkuDetail: true,
      },
    })

    return NextResponse.json(convertToPlainObject(response), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
