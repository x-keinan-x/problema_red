import { CreateOfferorTokenByRutSchema } from 'domain-clean/offeror/_schemas/create-offeror-token-by-rut'
import { createTokenBasedOnRutUseCase } from 'domain-clean/offeror/use-cases/create-token-based-on-rut.use-case'
import { NextResponse } from 'next/server'
import { errorHandler } from 'utils'

export const POST = async (req: Request) => {
  try {
    const body = await req.json()

    const parsed = CreateOfferorTokenByRutSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          message: 'Invalid request body',
          errors: parsed.error.format(),
        },
        { status: 400 },
      )
    }

    const result = await createTokenBasedOnRutUseCase(parsed.data)

    if (!result) {
      return NextResponse.json({ message: 'Offeror not found' }, { status: 404 })
    }

    return NextResponse.json(
      {
        accessToken: `Bearer ${result.token}`,
      },
      { status: 200 },
    )
  } catch (e) {
    return errorHandler(e)
  }
}
