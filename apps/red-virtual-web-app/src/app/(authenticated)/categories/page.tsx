export const dynamic = 'force-dynamic'

import CategoriesListTable from './_components/categories-list.table'
import { listFoodCategoryMealTypeTuplesFetcher } from './_fetchers/list-food-category-meal-type-tuples.fetcher'
import { getCategoryColumns } from './_utils/get-category-columns'

export default async function CategoriesDataTable() {
  const categories = await listFoodCategoryMealTypeTuplesFetcher()

  const dataAsCategoryColumns = getCategoryColumns(categories)

  return (
    <div className="px-4">
      <CategoriesListTable data={dataAsCategoryColumns} />
    </div>
  )
}
