import { listProductHistoryByProductIdUseCase } from 'domain-clean/product-history/use-cases/list-by-product-id.use-case'
import { NextRequest, NextResponse } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1', 10)
    const pageSize = parseInt(searchParams.get('pageSize') || '10', 10)

    const history = await listProductHistoryByProductIdUseCase({
      productId: params.id,
      page,
      pageSize,
      includeRelations: { createdByUser: true },
    })
    
    const response = {
      historyRecords: history.historyRecords.map(record => convertToPlainObject(record)),
      totalCount: history.pagination.totalCount,
    }

    return NextResponse.json(response, { status: 200 })
  } catch (e) {
    return errorHandler(e)
  }
}
