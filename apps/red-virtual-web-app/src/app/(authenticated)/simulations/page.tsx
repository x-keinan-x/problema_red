import SimulationsListTable from './_components/simulations-list.table'
import { listPaginatedSimulationsFetcher } from './_fetchers/list-paginated-simulations.fetcher'
import { getSimulationsListFilters, SimulationsSearchParams } from './_utils/get-simulations-list-filter'
import { simulationToColumnData } from './_utils/simulation-to-column-data'

export default async function SimulationsPage({
  searchParams,
}: {
  searchParams: SimulationsSearchParams
}) {
  const { paginationData, filters } = getSimulationsListFilters(searchParams)

  const { simulations, pagination } = await listPaginatedSimulationsFetcher({
    ...paginationData,
    ...filters,
  })

  return (
    <div className="px-4">
      <SimulationsListTable
        data={simulationToColumnData(simulations)}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
