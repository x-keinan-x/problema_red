'use client'

import { Priority } from 'domain-clean/enums'
import React, { FC, useMemo, useState } from 'react'

import { ClearFiltersButton, DataTable, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'
import { cn } from 'ui/lib/utils'

import { ColumnFilter } from '../../../_components/filters/column-filter'
import { DropDownFilter } from '../../../_components/filters/dropdown-filter'
import { SearchBar } from '../../../_components/filters/search-filter'
import { centerSupplyRequestTypeOptions } from '../../channel-boxes/_components/channel-boxes-list.table'
import { donationCorrelativeTypeOptions } from '../../rdt-boxes/_components/rdt-boxes-list.table'
import {
  getPendingRetrievalDirectColumns,
  PendingRetrievalDirectColumns,
} from './pending-retrieval-direct.columns'
import {
  getPendingRetrievalWarehouseColumns,
  PendingRetrievalWarehouseColumns,
} from './pending-retrieval-warehouse.columns'

interface PendingRetrievalBoxesListTableProps {
  directData: PendingRetrievalDirectColumns[]
  warehouseData: PendingRetrievalWarehouseColumns[]
  defaultTab?: 'direct' | 'warehouse'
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
  centerOptions: {
    id: string
    value: string
    priority: Priority
  }[]
}

const PendingRetrievalBoxesListTable: FC<PendingRetrievalBoxesListTableProps> = ({
  directData,
  warehouseData,
  defaultTab = 'direct',
  directPagination,
  warehousePagination,
  centerOptions,
}) => {
  const { getFilter } = useFilters()
  const [activeTab, setActiveTab] = useState<'direct' | 'warehouse'>(defaultTab)

  const offerorOptions = useMemo(() => {
    return Array.from(
      new Set(directData.map((item) => JSON.stringify({ id: item.offerorId, value: item.offerorName }))),
    ).map((str) => JSON.parse(str))
  }, [directData])

  const showViewDetails = (id: string) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    void id
    // TODO: Implementar drawer de visualización
  }

  const directColumns = getPendingRetrievalDirectColumns(showViewDetails)
  const warehouseColumns = getPendingRetrievalWarehouseColumns(showViewDetails)

  const activeColumns = useMemo(
    () => (activeTab === 'direct' ? directColumns : warehouseColumns),
    [activeTab, directColumns, warehouseColumns],
  )
  const mappedColumns = activeColumns
    .filter((col) => !!col.id && col.enableHiding !== false)
    .map((col) => ({ id: col.id ?? '', value: String(col.header) }))

  const hiddenCols =
    getFilter('hiddenCols')
      ?.split(',')
      .map((c) => c.trim()) || []

  const activePagination = activeTab === 'direct' ? directPagination : warehousePagination

  const renderFilters =
    activeTab === 'direct' ? (
      <div className="flex flex-row flex-wrap gap-2">
        <SearchBar className="w-[300px]" />
        <DropDownFilter title="Tipo caja" dropDownValues={donationCorrelativeTypeOptions} filterName="rdtTypes" />
        <DropDownFilter title="Oferente" dropDownValues={offerorOptions} filterName="offerorIds" />
        <ClearFiltersButton />
      </div>
    ) : (
      <div className="flex flex-row flex-wrap gap-2">
        <SearchBar className="w-[300px]" />
        <DropDownFilter title="Tipo" dropDownValues={centerSupplyRequestTypeOptions} filterName="warehouseTypes" />
        <DropDownFilter title="Centro" dropDownValues={centerOptions} filterName="centerIds" />
        <ClearFiltersButton />
      </div>
    )

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <h2 className="text-2xl font-semibold">
            Cajas pendientes de retiro
          </h2>
        </div>
      </div>

      <div className="flex gap-3 px-6">
        <button
          onClick={() => setActiveTab('direct')}
          className={cn(
            'border-b-2 pb-2 text-sm font-medium transition-colors',
            activeTab === 'direct'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700',
          )}
        >
          Directo en tienda
        </button>
        <button
          onClick={() => setActiveTab('warehouse')}
          className={cn(
            'border-b-2 pb-2 text-sm font-medium transition-colors',
            activeTab === 'warehouse'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700',
          )}
        >
          En bodega
        </button>
      </div>

      <div className="flex flex-row items-end justify-between">
        {renderFilters}
        <ColumnFilter columns={mappedColumns} />
      </div>

      <div className="overflow-x-auto">
        {activeTab === 'direct' ? (
          <DataTable<PendingRetrievalDirectColumns, unknown>
            columns={directColumns}
            data={directData}
            page={directPagination.currentPage}
            pageSize={directPagination.pageSize}
            total={directPagination.totalCount / Math.max(directPagination.pageSize, 1)}
            loading={false}
            baseRedirectUrl="/os/pending-retrieval-boxes"
            hiddenColumns={hiddenCols}
            hidePagination
          />
        ) : (
          <DataTable<PendingRetrievalWarehouseColumns, unknown>
            columns={warehouseColumns}
            data={warehouseData}
            page={warehousePagination.currentPage}
            pageSize={warehousePagination.pageSize}
            total={warehousePagination.totalCount / Math.max(warehousePagination.pageSize, 1)}
            loading={false}
            baseRedirectUrl="/os/pending-retrieval-boxes"
            hiddenColumns={hiddenCols}
            hidePagination
          />
        )}
      </div>

      <CustomPagination {...activePagination} />
    </div>
  )
}

export default PendingRetrievalBoxesListTable
