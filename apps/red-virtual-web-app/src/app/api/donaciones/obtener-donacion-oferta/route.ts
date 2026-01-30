import { SendDonationBoxDataSchema } from 'domain-clean/donation-box/_schemas/send-donation-box-data-schema'
import { createDonationBoxFromApiUseCase } from 'domain-clean/donation-box/use-cases/create-donation-box-from-api.use-case'
import { OfferorTokenPayload } from 'domain-clean/offeror/_utils/generate-offeror-token'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

import { UnauthorizedError, verifyBearerToken } from '../../auth/_utils/verify-bearer-token'

export const POST = async (req: Request) => {
  try {
    let payload: OfferorTokenPayload
    try {
      payload = verifyBearerToken<OfferorTokenPayload>(req)
    } catch (err) {
      if (err instanceof UnauthorizedError) {
        return new Response('Unauthorized', { status: 401 })
      }
      throw err
    }

    const { offerorId } = payload

    if (!offerorId) {
      return new Response('Unauthorized', { status: 401 })
    }

    const body = await req.json()

    const parsed = SendDonationBoxDataSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: 'Invalid request body',
          errors: parsed.error.format(),
        },
        { status: 400 },
      )
    }

    const response = await createDonationBoxFromApiUseCase(offerorId, parsed.data)

    return NextResponse.json(convertToPlainObject(response), { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
