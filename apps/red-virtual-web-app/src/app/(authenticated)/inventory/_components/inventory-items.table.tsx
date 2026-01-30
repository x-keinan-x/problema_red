'use client'

import { DistributionChannel, ExportableEntity, FamilyType } from 'domain-clean/enums'
import React, { FC } from 'react'
import { booleanToText, distributionChannelTranslation, familyTypeTranslation } from 'translations/enums'

import { DataTable, mapColumns, SubHeader, useFilters , ClearFiltersButton } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { useGetInventoryStatsFetcher } from '../_fetchers/use-get-inventory-stats'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DateRangeFilter } from '../../_components/filters/date-range-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { ExportToExcelButton } from '../../../_shared-components/export-to-excel-button'
import {
  getInventoryItemsColumns,
  InventoryItemsColumns,
  InventoryTableAction,
} from './inventory-items-list.columns'
import { InventoryStats } from './inventory-stats'
interface InventoryItemsListTableProps {
  data: InventoryItemsColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  actionButtonHandler?: (inventoryItem: InventoryItemsColumns) => void
  actionType?: InventoryTableAction
  addSubheader?: boolean
  addStats?: boolean
}

const distributionChannelsOptions = Object.values(DistributionChannel).map(channel => ({
  id: channel,
  value: distributionChannelTranslation[channel]
}))

const booleanOptions = [
  { id: 'true', value: booleanToText(true) },
  { id: 'false', value: booleanToText(false) },
]

const familyTypesOptions = Object.values(FamilyType).map(familyType => ({
  id: familyType,
  value: familyTypeTranslation[familyType]
}))

const InventoryItemsListTable: FC<InventoryItemsListTableProps> = ({
  data,
  pagination,
  actionButtonHandler,
  actionType = InventoryTableAction.VIEW,
  addSubheader = true,
  addStats = true,
}) => {
  const { data: inventoryStats } = useGetInventoryStatsFetcher()

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getInventoryItemsColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
      {addSubheader && (
        <div>
          <div className="flex items-center justify-between py-6 pl-6">
            <SubHeader title="Inventario" />
            <ExportToExcelButton entity={ExportableEntity.WAREHOUSE_INVENTORY} />
          </div>
        </div>
      )}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          <DropDownFilter title="Canal" dropDownValues={distributionChannelsOptions} filterName="channels"/>
          <DropDownFilter title="Con Stock" dropDownValues={booleanOptions} filterName="withStock"/>
          <DropDownFilter title="Tipo de familia" dropDownValues={familyTypesOptions} filterName="familyTypes"/>
          <DateRangeFilter />
          <ClearFiltersButton />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<InventoryItemsColumns, unknown>
          columns={getInventoryItemsColumns(actionButtonHandler, actionType)}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>
      <CustomPagination {...pagination} />

      {addStats && <InventoryStats stats={inventoryStats} />}
    </div>
  )
}

export default InventoryItemsListTable
