'use client'

import { Plus } from 'lucide-react'
import React, { FC, useState } from 'react'
import { booleanToText } from 'translations/enums'

import { Button, ClearFiltersButton, DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../_components/filters/column-filter'
import { DateRangeFilter } from '../../_components/filters/date-range-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateLocationDrawer } from './create-location-drawer'
import { EditLocationDrawer } from './edit-location-drawer'
import { WarehouseLocationDetailDrawer } from './warehouse-location-detail-drawer'
import {
  getWarehouseLocationHistoryColumns,
  WarehouseLocationHistoryColumns,
} from './warehouse-location-history-list.columns'
import {
  getWarehouseLocationsColumns,
  WarehouseLocationsColumns,
} from './warehouse-locations-list.columns'

export type LocationsWithSublocations = {
  locationName: string
  locationId: string
  sublocations: {
    sublocationName: string
    sublocationId: string
  }[]
}

interface WarehouseLocationsTabsWrapperProps {
  locationsWithSublocations: LocationsWithSublocations[]
  data: WarehouseLocationsColumns[]
  dataHistory: WarehouseLocationHistoryColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  historyPagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const booleanOptions = [
  { id: 'true', value: booleanToText(true) },
  { id: 'false', value: booleanToText(false) },
]

const WarehouseLocationsTabsWrapper: FC<WarehouseLocationsTabsWrapperProps> = ({
  locationsWithSublocations,
  data,
  dataHistory,
  pagination,
  historyPagination,
}) => {
  const { getFilter } = useFilters()
  const [activeTab, setActiveTab] = useState<'locations' | 'history'>('locations')
  const [isCreateLocationOpen, setIsCreateLocationOpen] = useState(false)
  const [isEditLocationOpen, setIsEditLocationOpen] = useState(false)
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<WarehouseLocationsColumns | null>(null)
  const [selectedLocationForDetail, setSelectedLocationForDetail] =
    useState<WarehouseLocationsColumns | null>(null)
  const [detailDrawerActiveTab, setDetailDrawerActiveTab] = useState<'sublocations' | 'skus'>(
    'sublocations',
  )

  const locationsMappedColumns = mapColumns(getWarehouseLocationsColumns())
  const historyMappedColumns = mapColumns(getWarehouseLocationHistoryColumns())

  const mappedColumns = activeTab === 'locations' ? locationsMappedColumns : historyMappedColumns

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const handleEdit = (id: string) => {
    const location = data.find((item) => item.id === id)
    if (location) {
      setSelectedLocation(location)
      setIsEditLocationOpen(true)
    }
  }

  const handleDetail = (id: string, tab: 'sublocations' | 'skus' = 'sublocations') => {
    const location = data.find((item) => item.id === id)
    if (location) {
      setSelectedLocationForDetail(location)
      setDetailDrawerActiveTab(tab)
      setIsDetailDrawerOpen(true)
    }
  }

  const handleMoveSku = () => {
    setDetailDrawerActiveTab('skus')
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader
            title={
              activeTab === 'locations'
                ? 'Listado de Ubicaciones'
                : 'Trazabilidad de Productos por Ubicación'
            }
          />
          {activeTab === 'locations' && (
            <Button variant="primary" icon={<Plus />} onClick={() => setIsCreateLocationOpen(true)}>
              Agregar
            </Button>
          )}
        </div>
      </div>

      <div className="flex gap-3 px-6">
        <Button
          variant="ghost"
          onClick={() => setActiveTab('locations')}
          className={`!rounded-none border-b-2 !px-3 !py-2 text-sm font-medium transition-colors ${
            activeTab === 'locations'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Ubicaciones
        </Button>
        <Button
          variant="ghost"
          onClick={() => setActiveTab('history')}
          className={`!rounded-none border-b-2 !px-3 !py-2 text-sm font-medium transition-colors ${
            activeTab === 'history'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Gestión
        </Button>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          {activeTab === 'locations' && (
            <DropDownFilter title="Vigente" dropDownValues={booleanOptions} filterName="isActive" />
          )}
          {activeTab === 'history' && <DateRangeFilter />}
          <ClearFiltersButton />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>

      <div className="overflow-x-auto">
        {activeTab === 'locations' ? (
          <DataTable<WarehouseLocationsColumns, unknown>
            columns={getWarehouseLocationsColumns(handleEdit, handleDetail)}
            data={data}
            page={pagination.currentPage}
            pageSize={pagination.pageSize}
            total={pagination.totalCount}
            loading={false}
            hiddenColumns={hiddenCols}
            hidePagination
          />
        ) : (
          <DataTable<WarehouseLocationHistoryColumns, unknown>
            columns={getWarehouseLocationHistoryColumns()}
            data={dataHistory}
            page={historyPagination.currentPage}
            pageSize={historyPagination.pageSize}
            total={historyPagination.totalCount}
            loading={false}
            hiddenColumns={hiddenCols}
            hidePagination
          />
        )}
      </div>

      <CustomPagination {...(activeTab === 'locations' ? pagination : historyPagination)} />

      <CreateLocationDrawer open={isCreateLocationOpen} onOpenChange={setIsCreateLocationOpen} />

      <EditLocationDrawer
        open={isEditLocationOpen}
        onOpenChange={setIsEditLocationOpen}
        locationData={
          selectedLocation
            ? {
                id: selectedLocation.id,
                name: selectedLocation.name,
                abbreviation: selectedLocation.abbreviation,
                isActive: selectedLocation.isActive,
              }
            : undefined
        }
      />

      <WarehouseLocationDetailDrawer
        locationsWithSublocations={locationsWithSublocations}
        open={isDetailDrawerOpen}
        onOpenChange={setIsDetailDrawerOpen}
        locationId={selectedLocationForDetail?.id}
        locationName={selectedLocationForDetail?.name}
        initialTab={detailDrawerActiveTab}
        onMoveSku={handleMoveSku}
      />
    </div>
  )
}

export default WarehouseLocationsTabsWrapper
