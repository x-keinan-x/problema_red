import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { ExportableEntity } from 'domain-clean/enums'

import { SubHeader } from 'ui'

import { RequestsTabNavigation } from './_components/requests-tab-navigation'
import SocialOrganizationRequestListTable from './_components/social-organization-requests-list.table'
import { listPaginatedSocialOrganizationRequestsFetcher } from './_fetchers/list-paginated-social-organization-requests.fetcher'
import {
  SocialOrganizationRequestSearchParams,
  getSocialOrganizationRequestListFilters,
} from './_utils/get-social-organization-request-list-filter'
import { mapRequestsApiResponseToRequests } from './_utils/requests-data-to-row-information'

export default async function SocialOrganizationRequestsPage({
  searchParams,
}: {
  searchParams: SocialOrganizationRequestSearchParams
}) {
  const { paginationData, tab, filters } = getSocialOrganizationRequestListFilters(searchParams)

  // Determine assignedTo filter based on tab
  const assignedToFilter = tab === 'assign' ? null : undefined

  const result = await listPaginatedSocialOrganizationRequestsFetcher({
    page: paginationData.page,
    pageSize: paginationData.pageSize,
    search: filters.searchTerm,
    status: filters.status,
    from: filters.from,
    until: filters.until,
    assignedTo: assignedToFilter,
  })

  const requestsData = mapRequestsApiResponseToRequests(result.socialOrganizationsRequests)

  return (
    <div className="px-4">
      <div className="flex flex-col gap-4">
        <div>
          <div className="flex items-center justify-between py-6 pl-6">
            <SubHeader title="Solicitudes de Organizaciones Sociales" />
            <ExportToExcelButton entity={ExportableEntity.SOCIAL_ORGANIZATION_REQUESTS} />
          </div>
        </div>
        <div className="pl-2 pr-3">
          <RequestsTabNavigation defaultValue="assign" />
        </div>
        <div className="pl-2 pr-3">
          <SocialOrganizationRequestListTable
            data={requestsData}
            pagination={{
              currentPage: result.pagination.currentPage,
              totalCount: result.pagination.totalCount,
              pageSize: paginationData.pageSize,
            }}
          />
        </div>
      </div>
    </div>
  )
}
