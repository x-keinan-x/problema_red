'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { ExportableEntity } from 'domain-clean/enums'
import React, { FC } from 'react'

import { DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateOfferorStoreSchema } from '../../offerors/_components/forms/create-offeror-store-schema'
import { CreateIndeterminateStoreDrawer } from './create-indeterminate-store-drawer'
import {
  getIndeterminateStoreColumns,
  IndetemrinateStore,
} from './indeterminate-store-list.columns'

interface OfferorListTableProps {
  data: IndetemrinateStore[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  offerorsData: { id: string; value: string }[]
}

const IndeterminateStoreListTable: FC<OfferorListTableProps> = ({
  data,
  pagination,
  offerorsData,
}) => {
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = React.useState<boolean>(false)
  const [offerorStoreId, setOfferorStoreId] = React.useState<string>('')
  const [offerorId, setOfferorId] = React.useState<string>('')
  const [defaultValues, setDefaultValues] = React.useState<Partial<CreateOfferorStoreSchema>>()

  function showCreateIndeterminateStoreDrawer(
    id: string,
    offerorId: string,
    defaultValues: Partial<CreateOfferorStoreSchema>,
  ) {
    setIsCreateDrawerOpen(true)
    setOfferorStoreId(id)
    setOfferorId(offerorId)
    setDefaultValues(defaultValues)
  }

  function showStoresOfferorDrawer() {}

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(
    getIndeterminateStoreColumns(showCreateIndeterminateStoreDrawer, showStoresOfferorDrawer),
  )

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado Locales Indeterminados" />
          <ExportToExcelButton entity={ExportableEntity.OFFEROR_STORES} />
        </div>
      </div>
      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row gap-2">
          <SearchBar className="w-[300px]" />
          <DropDownFilter
            title="Oferente"
            dropDownValues={offerorsData}
            filterName="offerorsList"
          />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>
      <DataTable<IndetemrinateStore, unknown>
        columns={getIndeterminateStoreColumns(
          showCreateIndeterminateStoreDrawer,
          showStoresOfferorDrawer,
        )}
        data={data}
        page={pagination.currentPage}
        pageSize={pagination.pageSize}
        total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
        loading={false}
        hiddenColumns={hiddenCols}
        hidePagination
      />
      <CustomPagination {...pagination} />
      <CreateIndeterminateStoreDrawer
        title="Crear Local"
        open={isCreateDrawerOpen}
        onOpenChange={setIsCreateDrawerOpen}
        offerorStoreId={offerorStoreId}
        offerorId={offerorId}
        defaultValues={defaultValues}
      />
    </div>
  )
}

export default IndeterminateStoreListTable
