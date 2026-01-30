import { getDonationBoxByIdUseCase } from 'domain-clean/donation-box/use-cases/get.use-case'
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

    const donationBox = await getDonationBoxByIdUseCase({
      id,
      includeRelations: { offerorStore: true },
    })

    if (!donationBox) {
      return NextResponse.json(
        { message: 'Caja de donación no encontrada' },
        { status: 404 },
      )
    }

    const donationBoxResponse = convertToPlainObject(donationBox)

    return NextResponse.json(donationBoxResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
