import { getDonationBoxItemByIdUseCase } from 'domain-clean/donation-box-item/use-cases/get.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'
import z from 'zod'

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const idSchema = z.string().uuid()
    const parsed = idSchema.safeParse(id)
    if (!parsed.success) {
      return new Response(JSON.stringify({ message: 'Invalid or missing id (must be UUID)' }), {
        status: 400,
      })
    }

    const donationBoxItem = await getDonationBoxItemByIdUseCase({
      id,
      includeRelations: {
        internalSku: true,
      },
    })

    if (!donationBoxItem) {
      return NextResponse.json(
        { message: 'Ítem de caja de donación no encontrado' },
        { status: 404 },
      )
    }

    const donationBoxItemResponse = convertToPlainObject(donationBoxItem)

    return NextResponse.json(donationBoxItemResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
