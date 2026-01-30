import { listComplementaryGroupProductsUseCase } from 'domain-clean/complementary-group/use-cases/list-products.use-case'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const pageSize = parseInt(searchParams.get('pageSize') || '8')
    const search = searchParams.get('search') || undefined

    const result = await listComplementaryGroupProductsUseCase({
      complementaryGroupId: params.id,
      page,
      pageSize,
      search,
    })

    return NextResponse.json({
      products: result.products,
      pagination: result.pagination,
    })
  } catch {
    return NextResponse.json(
      { error: 'Error al obtener los productos del grupo sustituto' },
      { status: 500 },
    )
  }
}
