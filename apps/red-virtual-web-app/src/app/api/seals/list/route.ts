import { listSealsUseCase } from 'domain-clean/seal/use-cases/list.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET() {
  try {
    const response = await listSealsUseCase({})

    return NextResponse.json(
      convertToPlainObject(
        response.seals.map((seal) => ({
          id: seal.id,
          gloss: seal.gloss,
        })),
      ),
      { status: 200 },
    )
  } catch (e) {
    return errorHandler(e)
  }
}
