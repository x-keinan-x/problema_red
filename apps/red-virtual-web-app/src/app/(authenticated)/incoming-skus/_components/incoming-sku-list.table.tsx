'use client'

import React, { FC, useState } from 'react'

import { DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateOfferorSkuDrawer } from '../../internal-skus/_components/drawers/create-offeror-sku-drawer'
import { getIncomingSkuColumns, IncomingSkuColumn } from './incoming-sku-list.columns'

interface IncomingSkuListTableProps {
  data: IncomingSkuColumn[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const IncomingSkuListTable: FC<IncomingSkuListTableProps> = ({ data, pagination }) => {
  const [showCreateOfferorSkuDrawer, setShowCreateOfferorSkuDrawer] = useState<boolean>(false)
  const [incomingSkuId, setIncomingSkuId] = useState<string>()
  const [offerorId, setOfferorId] = useState<string>()
  const [offerorCode, setOfferorCode] = useState<string>()

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getIncomingSkuColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  function handleCreateOfferorDrawer(id: string, offerorId: string, offerorCode: string) {
    setIncomingSkuId(id)
    setOfferorId(offerorId)
    setOfferorCode(offerorCode)
    setShowCreateOfferorSkuDrawer(true)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Visor de Sku Indeterminados en Donación" />
        </div>
      </div>
      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row gap-2">
          <SearchBar className="w-[300px]" />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>
      <DataTable<IncomingSkuColumn, unknown>
        columns={getIncomingSkuColumns(handleCreateOfferorDrawer)}
        data={data}
        page={pagination.currentPage}
        pageSize={pagination.pageSize}
        total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
        loading={false}
        hiddenColumns={hiddenCols}
        hidePagination
      />
      <CustomPagination {...pagination} />

      <CreateOfferorSkuDrawer
        title="Asociar Sku oferente a Sku interno"
        open={showCreateOfferorSkuDrawer}
        onOpenChange={setShowCreateOfferorSkuDrawer}
        offerorId={offerorId}
        offerorCode={offerorCode}
        incomingSkuId={incomingSkuId}
      />
    </div>
  )
}

export default IncomingSkuListTable
