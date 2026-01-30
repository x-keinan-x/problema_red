import { getInternalSkuUseCase } from 'domain-clean/internal-sku/use-cases/get.use-case'
import { getOfferorSkuByCodeUseCase } from 'domain-clean/offeror-sku/use-cases/get-by-code.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: Request, { params }: { params: { offerorSkuCode: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const offerorId = String(searchParams.get('offerorId') || undefined)

    const { offerorSkuCode } = params
    const offerorSku = await getOfferorSkuByCodeUseCase(offerorSkuCode, { offerorId })

    if (!offerorSku) return NextResponse.json(null, { status: 200 })

    const internalSku = await getInternalSkuUseCase(offerorSku.internalSkuId, {
      internalSkuDetail: true,
      product: false,
    })

    const internalSkuPlain = convertToPlainObject(internalSku)

    return NextResponse.json({ internalSku: internalSkuPlain }, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
