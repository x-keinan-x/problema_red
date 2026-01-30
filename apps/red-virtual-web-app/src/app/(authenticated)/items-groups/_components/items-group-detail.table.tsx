'use client'

import React, { FC } from 'react'

import { Button, DataTable, H2, useFilters } from 'ui'

import { SearchBar } from '../../_components/filters/search-filter'
import { getItemsGroupDetailColumns, ItemsGroupDetailColumns } from './items-group-detail.columns'

interface ItemsGroupDetailTableProps {
  data: ItemsGroupDetailColumns[]
}

const ItemsGroupDetailTable: FC<ItemsGroupDetailTableProps> = ({ data }) => {
  const { getFilter } = useFilters()

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-5">
      <div>
        <div className="flex items-center justify-between">
          <H2 className="text-base">Detalle Pallet</H2>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<ItemsGroupDetailColumns, unknown>
          columns={getItemsGroupDetailColumns()}
          data={data}
          page={1}
          pageSize={data.length}
          total={data.length}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
          border={false}
        />
      </div>
      <div className="mt-5 flex justify-end">
        <Button variant="primary">Calcular Asignación</Button>
      </div>
    </div>
  )
}

export default ItemsGroupDetailTable
