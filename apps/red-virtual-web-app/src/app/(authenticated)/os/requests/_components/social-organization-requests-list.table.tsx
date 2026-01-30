'use client'

import { useQueryClient } from '@tanstack/react-query'
import React, { FC } from 'react'
import { ColumnFilter } from 'src/app/(authenticated)/_components/filters/column-filter'
import { DateRangeFilter } from 'src/app/(authenticated)/_components/filters/date-range-filter'
import { DropDownFilter } from 'src/app/(authenticated)/_components/filters/dropdown-filter'
import { SearchBar } from 'src/app/(authenticated)/_components/filters/search-filter'
import { socialOrganizationRequestStatusTranslation } from 'translations'

import { DataTable, mapColumns, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { useSocialOrganizationRequestDetailFetcher } from '../_fetchers/use-get-social-organization-request-detail.fetcher'
import { socialOrganizationRequestToDrawerData } from '../_utils/social-organization-request-to-drawer-data'
import { SocialOrganizationRequestsDetailDrawer } from './detail-drawer/social-organization-requests-detail.drawer'
import {
  getSocialOrganizationRequestColumns,
  SocialOrganizationRequest,
} from './social-organization-requests-list.columns'

interface SocialOrganizationRequestListTableProps {
  data: SocialOrganizationRequest[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const SocialOrganizationRequestListTable: FC<SocialOrganizationRequestListTableProps> = ({
  data,
  pagination,
}) => {
  const [isDrawerOpen, setIsDrawerOpen] = React.useState<boolean>(false)
  const queryClient = useQueryClient()
  const [selectedSocialOrganizationRequestId, setSelectedSocialOrganizationRequestId] =
    React.useState<string>()

  const { data: requestWithOrganizationData, isLoading } =
    useSocialOrganizationRequestDetailFetcher(selectedSocialOrganizationRequestId)

  function showSocialOrganizationRequestDetails(id: string) {
    setSelectedSocialOrganizationRequestId(id)
    setIsDrawerOpen(true)
  }

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getSocialOrganizationRequestColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const statusList = Object.entries(socialOrganizationRequestStatusTranslation).map(
    ([id, value]) => ({
      id,
      value: value as string,
    }),
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row gap-2">
          <SearchBar className="w-[300px]" />
          <DateRangeFilter />
          <DropDownFilter title="Estado" dropDownValues={statusList} filterName="status" />
          <SocialOrganizationRequestsDetailDrawer
            open={isDrawerOpen}
            onOpenChange={setIsDrawerOpen}
            loading={isLoading}
            socialOrganizationRequestId={selectedSocialOrganizationRequestId}
            requestData={socialOrganizationRequestToDrawerData(requestWithOrganizationData)}
            socialOrganizationRequestData={requestWithOrganizationData}
            onEditSuccess={() => {
              if (selectedSocialOrganizationRequestId) {
                queryClient.invalidateQueries({ 
                  queryKey: ['get-social-organization-request-detail', selectedSocialOrganizationRequestId] 
                })
              }
            }}
            onObservationsSuccess={() => {
              if (selectedSocialOrganizationRequestId) {
                queryClient.invalidateQueries({ 
                  queryKey: ['get-social-organization-request-detail', selectedSocialOrganizationRequestId] 
                })
              }
            }}
          />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>
      <DataTable<SocialOrganizationRequest, unknown>
        columns={getSocialOrganizationRequestColumns(showSocialOrganizationRequestDetails)}
        data={data}
        page={pagination.currentPage}
        pageSize={pagination.pageSize}
        total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
        loading={false}
        baseRedirectUrl="/social-organization-requests"
        hiddenColumns={hiddenCols}
        hidePagination
      />
      <CustomPagination {...pagination} />
    </div>
  )
}

export default SocialOrganizationRequestListTable
