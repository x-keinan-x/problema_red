import { getProductsStatsUseCase } from 'domain-clean/product/use-cases/get-stats.use-case'

import ProductListTable from './_components/product-list.table'
import { ProductStats } from './_components/product-stats'
import { listActiveFamiliesFetcher } from './_fetchers/list-active-families.fetcher'
import { listPaginatedProductsFetcher } from './_fetchers/list-paginated-products.fetcher'
import { getProductColumns } from './_utils/get-product-columns'
import { getProductListFilters, ProductSearchParams } from './_utils/get-product-list-filter'

export default async function ProductsDataTable({
  searchParams,
}: {
  searchParams: ProductSearchParams
}) {
  const { paginationData, filters } = getProductListFilters(searchParams)

  const [families, { products, pagination }, stats] = await Promise.all([
    listActiveFamiliesFetcher(),
    listPaginatedProductsFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      search: filters.searchTerm,
      familyId: filters.families,
      priority: filters.priorities,
      channel: filters.distributionChannels,
      familyType: filters.familyType,
      isUnit: filters.isUnit,
      applyBasket: filters.applyBasket,
      ageSegments: filters.ageSegments,
    }),
    getProductsStatsUseCase({}),
  ])

  const data = getProductColumns(products)
  const familiesPlain = families.map((f) => ({ id: f.id, name: f.name, isFood: f.isFood }))

  return (
    <div className="space-y-6 px-4">
      <ProductListTable
        data={data}
        families={familiesPlain}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />

      <ProductStats stats={stats} />
    </div>
  )
}
