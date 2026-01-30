import SocialOrganizationListTable from './_components/os-list.table'
import { listDescriptionsFetcher } from './_fetchers/list-description-options.fetcher'
import { listPaginatedSocialOrganizationsFetcher } from './_fetchers/list-paginated-social-organizations.fetcher'
import { getOSListFilters, type OSSearchParams } from './_utils/get-os-list-filter'
import { socialOrganizationToColumnData } from './_utils/os-to-column-data'

export default async function SocialOrganizationDataTable({
  searchParams,
}: {
  searchParams: OSSearchParams
}) {
  const { paginationData, filters } = getOSListFilters(searchParams)

  const [{ socialOrganizations, pagination }, descriptions] = await Promise.all([
    listPaginatedSocialOrganizationsFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      search: filters.searchTerm,
      status: filters.status,
      descriptionIds: filters.descriptionIds,
      types: filters.types,
      regions: filters.regions,
      communes: filters.communes,
      from: filters.from,
      until: filters.until,
      sortBy: filters.sortBy,
      sortDirection: filters.sortDirection,
    }),
    listDescriptionsFetcher(),
  ])
  const data = socialOrganizationToColumnData(socialOrganizations)

  return (
    <div className="px-4">
      <SocialOrganizationListTable
        data={data}
        descriptionOptions={descriptions.map((description) => description.toObject())}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
      />
    </div>
  )
}
