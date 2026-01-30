import { socialAssistantRoles } from 'domain-clean/role/role-mapping'
import { getUsersByRolesFetcher } from 'src/app/_fetchers/get-users-by-roles.fetcher'

import SupervisionPlanningListTable from '../_components/supervision-planning-list.table'
import { listPaginatedSupervisionPlanningsWithVisitAndCenterAndSocialOrganization } from '../_fetchers/list-paginated-supervision-plannings-with-visit-and-center-and-social-organization.fetcher'
import {
  getSupervisionPlanningListFilters,
  type SupervisionPlanningSearchParams,
} from '../_utils/get-supervision-planning-list-filter'
import { supervisionPlanningWithRelationsToColumn } from '../_utils/supervision-planning-with-relations-to-column-data'

export default async function SupervisionPlanningPage({
  searchParams,
}: {
  searchParams: SupervisionPlanningSearchParams
}) {
  const { paginationData, filters } = getSupervisionPlanningListFilters(searchParams)

  const [{ supervisionPlanningsWithRelations, pagination }, socialWorkerUsersData] =
    await Promise.all([
      listPaginatedSupervisionPlanningsWithVisitAndCenterAndSocialOrganization({
        pageSize: paginationData.pageSize,
        page: paginationData.page,
        search: filters.searchTerm,
      }),
      getUsersByRolesFetcher({ roles: socialAssistantRoles }),
    ])

  const socialWorkerUsers = socialWorkerUsersData.map((user) => ({
    id: user.id,
    rut: user.rut,
    fullName: user.fullName,
  }))

  const supervisionPlanningsData = supervisionPlanningWithRelationsToColumn(
    supervisionPlanningsWithRelations,
  )

  return (
    <div className="px-4">
      <SupervisionPlanningListTable
        data={supervisionPlanningsData}
        pagination={{
          ...pagination,
          pageSize: paginationData.pageSize,
        }}
        socialWorkerUsers={socialWorkerUsers}
      />
    </div>
  )
}
