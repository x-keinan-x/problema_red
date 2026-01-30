'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { useQueryClient } from '@tanstack/react-query'
import { ExportableEntity } from 'domain-clean/enums'
import React, { FC } from 'react'
import {
  booleanToText,
  centerStatusTranslation,
  priorityTranslation,
  distributionChannelTranslation,
  weekdayTranslation,
} from 'translations'

import { ClearFiltersButton, DataTable, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { useCenterDetailFetcher } from '../_fetchers/get-center-detail.fetcher'
import { centerDataToRowInformation } from '../_utils/center-data-to-row-information'
import { getClassNameByText, getStatusToClassName } from '../_utils/center-status.utils'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { LocationFilters } from '../../_components/filters/location-filters'
import { SearchBar } from '../../_components/filters/search-filter'
import { CenterDetailDrawer } from './center-detail-drawer'
import { CenterColumns, getCenterColumns } from './center-list.columns'
import { EditCenterDrawer, DrawerMode } from './edit-center-drawer/edit-center-drawer'

interface CenterListTableProps {
  data: CenterColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const CenterListTable: FC<CenterListTableProps> = ({ data, pagination }) => {
  const [isInformationDrawerOpen, setIsInformationDrawerOpen] = React.useState(false)
  const [isEditDrawerOpen, setIsEditDrawerOpen] = React.useState(false)
  const [drawerMode, setDrawerMode] = React.useState<DrawerMode>('edit')
  const [centerId, setCenterId] = React.useState<string>()

  const { getFilter } = useFilters()
  const queryClient = useQueryClient()
  const { data: centerDetails, isLoading } = useCenterDetailFetcher(centerId)

  const status = Object.entries(centerStatusTranslation).map(([id, value]) => ({ id, value }))
  const priorities = Object.entries(priorityTranslation).map(([id, value]) => ({ id, value }))
  const channels = Object.entries(distributionChannelTranslation).map(([id, value]) => ({
    id,
    value,
  }))
  const booleanOptions = [
    { id: 'true', value: booleanToText(true) },
    { id: 'false', value: booleanToText(false) },
  ]
  const pickedUpDays = Object.entries(weekdayTranslation).map(([id, value]) => ({ id, value }))

  const showCenterDetails = (id: string) => {
    setCenterId(id)
    setIsInformationDrawerOpen(true)
  }

  const showEditCenter = (id: string) => {
    setCenterId(id)
    setDrawerMode('edit')
    setIsEditDrawerOpen(true)
  }

  const showViewCenter = (id: string) => {
    setCenterId(id)
    setDrawerMode('view')
    setIsEditDrawerOpen(true)
  }

  const handleCenterInfoChange = () =>
    centerId &&
    queryClient.invalidateQueries({
      queryKey: ['get-center-detail', centerId],
    })

  const columns = getCenterColumns(showCenterDetails, showEditCenter, showViewCenter)

  const mappedColumns = columns
    .filter((col) => !!col.id)
    .map((col) => ({ id: col.id ?? '', value: String(col.header) }))

  const hiddenCols =
    getFilter('hiddenCols')
      ?.split(',')
      .map((c) => c.trim()) || []

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Centros" />
          <ExportToExcelButton entity={ExportableEntity.CENTERS} />
        </div>
      </div>

      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row flex-wrap gap-2">
          <SearchBar className="w-[300px]" />
          <DropDownFilter title="Estado" dropDownValues={status} filterName="status" />
          <DropDownFilter title="Prioridad" dropDownValues={priorities} filterName="priority" />
          <DropDownFilter
            title="Sellos"
            dropDownValues={booleanOptions}
            filterName="acceptsSeals"
            singleSelect
          />
          <DropDownFilter
            title="Sobrestock"
            dropDownValues={booleanOptions}
            filterName="appliesOverstock"
            singleSelect
          />
          <DropDownFilter
            title="Días retiro"
            dropDownValues={pickedUpDays}
            filterName="pickedUpDays"
          />
          <LocationFilters />
          <DropDownFilter title="Canal" dropDownValues={channels} filterName="channels" />
          <DropDownFilter
            title="Modif. pendiente"
            dropDownValues={booleanOptions}
            filterName="pendingModifications"
            singleSelect
          />
          <ClearFiltersButton />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>

      <div className="overflow-x-auto">
        <DataTable<CenterColumns, unknown>
          columns={columns}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
          loading={false}
          baseRedirectUrl="/centers"
          hiddenColumns={hiddenCols}
          hidePagination
          legend={{
            valueKey: 'status',
            getValueToClassName: getStatusToClassName,
            valueMapper: centerStatusTranslation,
            getClassNameByText,
          }}
        />
      </div>

      <CustomPagination {...pagination} />

      <CenterDetailDrawer
        title="Información Centro"
        open={isInformationDrawerOpen}
        onOpenChange={setIsInformationDrawerOpen}
        data={centerDetails ? centerDataToRowInformation(centerDetails) : undefined}
        loading={isLoading}
      />

      {centerDetails && (
        <EditCenterDrawer
          open={isEditDrawerOpen}
          onOpenChange={setIsEditDrawerOpen}
          data={centerDetails}
          loading={isLoading}
          mode={drawerMode}
          centerId={centerId}
          onCenterInfoChange={handleCenterInfoChange}
        />
      )}
    </div>
  )
}

export default CenterListTable
