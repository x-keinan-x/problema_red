import { getProductUseCase } from 'domain-clean/product/use-cases/get.use-case'
import { NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const product = await getProductUseCase(id)
    
    if (!product) {
      return NextResponse.json({ message: 'Producto no encontrado' }, { status: 404 })
    }

    const productResponse = convertToPlainObject(product)

    return NextResponse.json(productResponse, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
