'use client'

import React, { FC } from 'react'
import { DropDownFilter } from 'src/app/(authenticated)/_components/filters/dropdown-filter'
import { donationCorrelativeTypeTranslation } from 'translations'

import { ClearFiltersButton, DataTable, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../../_components/filters/column-filter'
import { SearchBar } from '../../../_components/filters/search-filter'
import { getRDTBoxesColumns, RDTBoxesColumns } from './rdt-boxes-list.columns'

interface RDTBoxesListTableProps {
  data: RDTBoxesColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  centerOptions: {
    id: string
    value: string
  }[]
}

export const donationCorrelativeTypeOptions = Object.entries(donationCorrelativeTypeTranslation).map(([id, value]) => ({
  id,
  value: value as string,
}))

const RDTBoxesListTable: FC<RDTBoxesListTableProps> = ({ data, pagination, centerOptions }) => {
  const { getFilter } = useFilters()

  const showViewBox = (id: string) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    void id
    // TODO: Implementar drawer de visualización
  }

  const columns = getRDTBoxesColumns(showViewBox)

  const mappedColumns = columns
    .filter((col) => !!col.id && col.enableHiding !== false)
    .map((col) => ({ id: col.id ?? '', value: String(col.header) }))

  const hiddenCols =
    getFilter('hiddenCols')
      ?.split(',')
      .map((c) => c.trim()) || []

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <h2 className="text-2xl font-semibold">Cajas disponibles - Directo en Tienda</h2>
        </div>
      </div>

      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row flex-wrap gap-2">
          <SearchBar className="w-[300px]" />
          <DropDownFilter title="Tipo caja" dropDownValues={donationCorrelativeTypeOptions} filterName="types" />
          <DropDownFilter title="Centro" dropDownValues={centerOptions} filterName="centerIds" />
          <ClearFiltersButton />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>

      <div className="overflow-x-auto">
        <DataTable<RDTBoxesColumns, unknown>
          columns={columns}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
          loading={false}
          baseRedirectUrl="/os/rdt-boxes"
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>

      <CustomPagination {...pagination} />
    </div>
  )
}

export default RDTBoxesListTable
