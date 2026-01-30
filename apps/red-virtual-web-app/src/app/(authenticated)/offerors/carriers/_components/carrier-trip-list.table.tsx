'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { ExportableEntity } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import React, { FC, useState } from 'react'
import { carrierTripTypeTranslation } from 'translations'

import { Button, DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { timeOptions } from '../_utils/get-time-options'
import { ColumnFilter } from '../../../_components/filters/column-filter'
import { DateRangeFilter } from '../../../_components/filters/date-range-filter'
import { DropDownFilter } from '../../../_components/filters/dropdown-filter'
import { SearchBar } from '../../../_components/filters/search-filter'
import { getCarrierTripColumns, CarrierTrip } from './carrier-trip-list.columns'
import { CreateCarrierTripDrawer } from './drawers/create-carrier-trip-drawer'

interface CarrierTripListTableProps {
  data: CarrierTrip[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const CarrierTripListTable: FC<CarrierTripListTableProps> = ({ data, pagination }) => {
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState<boolean>(false)
  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getCarrierTripColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const showCreateCarrierTripDrawer = () => {
    setIsCreateDrawerOpen(true)
  }

  const typeOptions = Object.entries(carrierTripTypeTranslation).map(([key, label]) => ({
    id: key,
    value: label,
  }))

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Transportes Oferentes" />
          <div className="flex gap-2">
            <ExportToExcelButton entity={ExportableEntity.CARRIER_TRIPS} />
            <Button variant="primary" icon={<Plus />} onClick={showCreateCarrierTripDrawer}>
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row flex-wrap gap-2">
          <SearchBar className="w-[300px]" />
          <DateRangeFilter />
          <DropDownFilter title="Tipo" dropDownValues={typeOptions} filterName="type" />
          <DropDownFilter
            title="Horarios"
            dropDownValues={timeOptions}
            filterName="scheduledTime"
          />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>
      <DataTable<CarrierTrip, unknown>
        columns={getCarrierTripColumns()}
        data={data}
        page={pagination.currentPage}
        pageSize={pagination.pageSize}
        total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
        loading={false}
        hiddenColumns={hiddenCols}
        hidePagination
      />
      <CustomPagination {...pagination} />
      <CreateCarrierTripDrawer
        title="Crear Transporte"
        open={isCreateDrawerOpen}
        onOpenChange={setIsCreateDrawerOpen}
      />
    </div>
  )
}

export default CarrierTripListTable
