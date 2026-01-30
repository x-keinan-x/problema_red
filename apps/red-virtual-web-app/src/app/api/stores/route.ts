import { Commune, OfferorStoreStatus, Region } from 'domain-clean/enums'
import { listPaginatedOfferorStoresUseCase } from 'domain-clean/offeror-store/use-cases/list-paginated.use-case'
import { NextResponse, NextRequest } from 'next/server'
import { convertToPlainObject, errorHandler } from 'utils'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl

    const page = Number(searchParams.get('page')) || 1
    const pageSize = Number(searchParams.get('pageSize')) || 10
    const search = searchParams.get('search') ?? undefined
    const status = searchParams.getAll('status') as OfferorStoreStatus[]
    const communes = searchParams.getAll('communes') as Commune[]
    const regions = searchParams.getAll('regions') as Region[]
    const offerorId = searchParams.get('offerorId') ?? undefined

    const { offerorStores, pagination } = await listPaginatedOfferorStoresUseCase({
      page,
      pageSize,
      filters: {
        search,
        status,
        communes,
        regions,
        offerorId,
      },
    })

    return NextResponse.json(
      {
        offerorStores: offerorStores.map(convertToPlainObject),
        pagination,
      },
      { status: 200 },
    )
  } catch (e) {
    return errorHandler(e)
  }
}
