import { Breadcrumb, NavigationTab, SubHeader } from 'ui'

import { CentersTab } from '../../_components/centers-tab'
import { EditOSForm } from '../../_components/forms/edit-os-form'
import { SocialOrganizationContactsTab } from '../../_components/social-organization-contacts-tab'
import { SocialOrganizationUsersTab } from '../../_components/social-organization-users-tab'
import { getSocialOrganizationFetcher } from '../../_fetchers/get-social-organization-detail.fetcher'
import { listPaginatedCentersFetcher } from '../../_fetchers/list-paginated-centers.fetcher'
import { centerDataToRowInformation } from '../../_utils/centers-data-to-row-information'
import { formatSocialOrganizationToFormData } from '../../_utils/format-social-organization-to-form-data'
import { getCentersListFilters, CentersSearchParams } from '../../_utils/get-centers-list-filter'
import { getDescriptionsFetcher } from '../../../../_fetchers/get-descriptions.fetcher'

export default async function EditSocialOrganizationPage({
  params,
  searchParams,
}: {
  params: { id: string }
  searchParams: CentersSearchParams & { tab?: string }
}) {
  const { paginationData, searchTerm } = getCentersListFilters(searchParams)

  const [descriptionsData, existingData, { centers, pagination }] = await Promise.all([
    getDescriptionsFetcher(),
    getSocialOrganizationFetcher(params.id),
    listPaginatedCentersFetcher({
      page: paginationData.page,
      pageSize: paginationData.pageSize,
      search: searchTerm,
      socialOrganizationId: params.id,
    }),
  ])

  const descriptions = descriptionsData.map(
    (desc: { id: string; label: string; createdAt?: string; updatedAt?: string | null }) => ({
      id: desc.id,
      label: desc.label,
    }),
  )

  const formData = existingData ? formatSocialOrganizationToFormData(existingData) : undefined

  const breadcrumbItems = [
    { title: 'Organizaciones Sociales' },
    { title: 'Listado de Organizaciones Sociales' },
    { title: 'Editar' },
    { title: 'Ficha Organización Social' },
  ]

  const tabs = [
    {
      value: 'information',
      label: 'Información General',
      content: <EditOSForm id={params.id} descriptions={descriptions} existingData={formData} />,
    },
    {
      value: 'centers',
      label: 'Centros',
      content: (
        <CentersTab
          socialOrganizationId={params.id}
          data={centerDataToRowInformation(centers)}
          pagination={{
            currentPage: paginationData.page,
            totalCount: pagination.totalCount,
            pageSize: paginationData.pageSize,
          }}
        />
      ),
    },
    {
      value: 'contacts',
      label: 'Contactos',
      content: <SocialOrganizationContactsTab socialOrganizationId={params.id} />,
    },
    {
      value: 'users',
      label: 'Usuarios',
      content: <SocialOrganizationUsersTab socialOrganizationId={params.id} />,
    },
  ]

  return (
    <>
      <header className="w-full border-b bg-secondary-background/50 py-3 pl-8 pr-5">
        <Breadcrumb items={breadcrumbItems} />
      </header>
      <div className="flex flex-col gap-3 px-8 py-6">
        <SubHeader
          title={`Ficha Organización Social - ${existingData?.name || 'Nueva Organización Social'}`}
          onBack="/os"
        />
        <NavigationTab tabs={tabs} defaultValue={searchParams.tab || 'information'} />
      </div>
    </>
  )
}
