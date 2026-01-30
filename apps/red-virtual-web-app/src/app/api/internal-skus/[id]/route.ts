import { getInternalSkuUseCase } from 'domain-clean/internal-sku/use-cases'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'
import z from 'zod'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    const idSchema = z.string().uuid()
    const parsed = idSchema.safeParse(id)
    if (!parsed.success) {
      return new Response(JSON.stringify({ message: 'Invalid or missing id (must be UUID)' }), {
        status: 400,
      })
    }
    const internalSkuWithRelations = await getInternalSkuUseCase(id, {
      internalSkuDetail: true,
      product: true,
    })

    const internalSkuWithRelationsResponse = convertToPlainObject(internalSkuWithRelations)

    return NextResponse.json(internalSkuWithRelationsResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
