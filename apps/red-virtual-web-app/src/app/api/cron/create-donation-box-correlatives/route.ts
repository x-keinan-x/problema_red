import { createDonationCorrelativeWithPendingBoxesUseCase } from 'domain-clean/donation-correlative/use-cases/create-with-pending-boxes.use-case'
import { NextResponse } from 'next/server'
import { errorHandler } from 'utils'

export async function POST(request: Request) {
  try {
    const auth = request.headers.get('authorization')
    const cronSecret = process.env.CRON_SECRET
    if (!cronSecret || auth !== `Bearer ${cronSecret}`) {
      return new Response('Unauthorized', { status: 401 })
    }

    const response = await createDonationCorrelativeWithPendingBoxesUseCase()

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
