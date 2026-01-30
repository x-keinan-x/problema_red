'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { ExportableEntity, SocialOrganizationStatus } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import React, { FC } from 'react'
import {
  socialOrganizationStatusTranslation,
  socialOrganizationTypeTranslation,
} from 'translations'

import { Button, DataTable, mapColumns, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { DescriptionOption } from '../_fetchers/list-description-options.fetcher'
import { useSocialOrganizationFetcher } from '../_fetchers/use-get-social-organization-detail.fetcher'
import { socialOrganizationDataToRowInformation } from '../_utils/social-organization-data-to-row-information'
import { getStatusToClassName, getClassNameByText } from '../_utils/social-organization-status.util'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DateRangeFilter } from '../../_components/filters/date-range-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { LocationFilters } from '../../_components/filters/location-filters'
import { SearchBar } from '../../_components/filters/search-filter'
import { getSocialOrganizationColumns, SocialOrganizationColumns } from './os-list.columns'
import { SocialOrganizationInfoDrawer } from './social-organization-info-drawer'

interface SocialOrganizationListTableProps {
  data: SocialOrganizationColumns[]
  descriptionOptions: DescriptionOption[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const SocialOrganizationListTable: FC<SocialOrganizationListTableProps> = ({
  data,
  descriptionOptions,
  pagination,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState<boolean>(false)
  const [socialOrganizationId, setSocialOrganizationId] = React.useState<string>()

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getSocialOrganizationColumns(showSocialOrganizationDetails))

  const statusOptions = Object.values(SocialOrganizationStatus).map((status) => ({
    id: status,
    value: socialOrganizationStatusTranslation[status],
  }))

  const transformedDescriptionOptions = descriptionOptions.map((descriptionOption) => ({
    id: descriptionOption.id,
    value: descriptionOption.label,
  }))

  const typeOptions = Object.entries(socialOrganizationTypeTranslation).map(([id, value]) => ({
    id,
    value: value as string,
  }))

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  function showSocialOrganizationDetails(id: string) {
    setSocialOrganizationId(id)
    setIsDrawerOpen(true)
  }

  const { data: socialOrganizationDetails, isLoading } =
    useSocialOrganizationFetcher(socialOrganizationId)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <h2 className="text-2xl font-semibold">Listado de Organizaciones Sociales</h2>
          <div className="flex gap-2">
            <ExportToExcelButton entity={ExportableEntity.SOCIAL_ORGANIZATIONS} />
            <Button variant="primary" icon={<Plus />} href="/os/create">
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row flex-wrap gap-2">
          <SearchBar className="w-[300px]" />
          <DateRangeFilter />
          <DropDownFilter title="Estado" dropDownValues={statusOptions} filterName="status" />
          <DropDownFilter
            title="Descripción"
            dropDownValues={transformedDescriptionOptions}
            filterName="descriptionId"
          />
          <DropDownFilter title="Tipo" dropDownValues={typeOptions} filterName="type" />
          <LocationFilters />
          <SocialOrganizationInfoDrawer
            title="Información Organización Social"
            open={isDrawerOpen}
            onOpenChange={setIsDrawerOpen}
            data={socialOrganizationDataToRowInformation(socialOrganizationDetails)}
            loading={isLoading}
            coordinates={
              socialOrganizationDetails?.coordLat && socialOrganizationDetails?.coordLng
                ? {
                    lat: parseFloat(socialOrganizationDetails.coordLat),
                    lng: parseFloat(socialOrganizationDetails.coordLng),
                  }
                : null
            }
          />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>
      <DataTable<SocialOrganizationColumns, unknown>
        columns={getSocialOrganizationColumns(showSocialOrganizationDetails)}
        data={data}
        page={pagination.currentPage}
        pageSize={pagination.pageSize}
        total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
        loading={false}
        baseRedirectUrl="/os"
        options={{
          meta: {},
        }}
        hiddenColumns={hiddenCols}
        hidePagination
        legend={{
          valueKey: 'estado',
          getValueToClassName: getStatusToClassName,
          valueMapper: socialOrganizationStatusTranslation,
          getClassNameByText,
        }}
      />
      <CustomPagination {...pagination} />
    </div>
  )
}

export default SocialOrganizationListTable
