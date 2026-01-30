'use client'

import React, { FC, useState } from 'react'

import { ClearFiltersButton, DataTable, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../../_components/filters/column-filter'
import { DateRangeFilter } from '../../../_components/filters/date-range-filter'
import { SearchBar } from '../../../_components/filters/search-filter'
import {
  getHistoricalBoxesDirectColumns,
  HistoricalBoxesDirectColumns,
} from './historical-boxes-direct.columns'
import {
  getHistoricalBoxesWarehouseColumns,
  HistoricalBoxesWarehouseColumns,
} from './historical-boxes-warehouse.columns'

interface HistoricalBoxesListTableProps {
  directData: HistoricalBoxesDirectColumns[]
  warehouseData: HistoricalBoxesWarehouseColumns[]
  directPagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  warehousePagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const HistoricalBoxesListTable: FC<HistoricalBoxesListTableProps> = ({
  directData,
  warehouseData,
  directPagination,
  warehousePagination,
}) => {
  const { getFilter } = useFilters()
  const [activeTab, setActiveTab] = useState<'direct' | 'warehouse'>('direct')

  const showViewDetails = (id: string) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    void id
    // TODO: Implementar drawer de visualización
  }

  const showViewGuides = (id: string) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    void id
    // TODO: Implementar drawer de visualización de guías
  }

  const directColumns = getHistoricalBoxesDirectColumns(showViewDetails, showViewGuides)
  const warehouseColumns = getHistoricalBoxesWarehouseColumns(showViewDetails, showViewGuides)

  const mappedColumns = (activeTab === 'direct' ? directColumns : warehouseColumns)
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
          <h2 className="text-2xl font-semibold">
            {activeTab === 'direct' ? 'Cajas Históricas' : 'Solicitudes Históricas'}
          </h2>
        </div>
      </div>

      <div className="flex gap-3 px-6">
        <button
          onClick={() => setActiveTab('direct')}
          className={`border-b-2 pb-2 text-sm font-medium transition-colors ${
            activeTab === 'direct'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Directo en tienda
        </button>
        <button
          onClick={() => setActiveTab('warehouse')}
          className={`border-b-2 pb-2 text-sm font-medium transition-colors ${
            activeTab === 'warehouse'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          En Bodega
        </button>
      </div>

      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row flex-wrap gap-2">
          <SearchBar className="w-[300px]" />
          <DateRangeFilter />
          <ClearFiltersButton />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>

      <div className="overflow-x-auto">
        {activeTab === 'direct' ? (
          <DataTable<HistoricalBoxesDirectColumns, unknown>
            columns={directColumns}
            data={directData}
            page={directPagination.currentPage}
            pageSize={directPagination.pageSize}
            total={directPagination.totalCount / Math.max(directPagination.pageSize, 1)}
            loading={false}
            baseRedirectUrl="/os/historical-boxes"
            hiddenColumns={hiddenCols}
            hidePagination
          />
        ) : (
          <DataTable<HistoricalBoxesWarehouseColumns, unknown>
            columns={warehouseColumns}
            data={warehouseData}
            page={warehousePagination.currentPage}
            pageSize={warehousePagination.pageSize}
            total={warehousePagination.totalCount / Math.max(warehousePagination.pageSize, 1)}
            loading={false}
            baseRedirectUrl="/os/historical-boxes"
            hiddenColumns={hiddenCols}
            hidePagination
          />
        )}
      </div>

      <CustomPagination {...(activeTab === 'direct' ? directPagination : warehousePagination)} />
    </div>
  )
}

export default HistoricalBoxesListTable
