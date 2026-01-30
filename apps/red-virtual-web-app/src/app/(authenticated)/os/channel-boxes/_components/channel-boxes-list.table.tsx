'use client'

import { Priority } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import React, { FC, useState } from 'react'
import { DropDownFilter } from 'src/app/(authenticated)/_components/filters/dropdown-filter'
import { centerSupplyRequestTypeTranslation } from 'translations/enums'

import { Button, ClearFiltersButton, DataTable, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../../_components/filters/column-filter'
import { SearchBar } from '../../../_components/filters/search-filter'
import { SupplyRequestDrawer } from '../../admin/_components/supply-request-drawer'
import { ChannelBoxesDetailDrawer } from './channel-boxes-detail.drawer'
import { getChannelBoxesColumns, ChannelBoxesColumns } from './channel-boxes-list.columns'
interface ChannelBoxesListTableProps {
  data: ChannelBoxesColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  centers: { id: string; name: string; priority: Priority }[]
}

export const centerSupplyRequestTypeOptions = Object.entries(centerSupplyRequestTypeTranslation).map(([id, value]) => ({
  id,
  value,
}))

const ChannelBoxesListTable: FC<ChannelBoxesListTableProps> = ({
  data,
  pagination,
  centers,
}) => {
  const { getFilter } = useFilters()
  const [supplyRequestDrawerOpen, setSupplyRequestDrawerOpen] = useState(false)
  const [detailDrawerOpen, setDetailDrawerOpen] = useState(false)
  const [selectedSupplyRequestId, setSelectedSupplyRequestId] = useState<string>('')

  const centerOptions = centers.map((center) => ({
    id: center.id,
    value: center.name,
    priority: center.priority,
  }))

  const showViewBox = (id: string) => {
    setSelectedSupplyRequestId(id)
    setDetailDrawerOpen(true)
  }

  const columns = getChannelBoxesColumns(showViewBox)

  const mappedColumns = columns
    .filter((col) => !!col.id && col.enableHiding !== false)
    .map((col) => ({ id: col.id ?? '', value: String(col.header) }))

  const hiddenCols =
    getFilter('hiddenCols')
      ?.split(',')
      .map((c) => c.trim()) || []

  return (
    <>
      <div className="flex flex-col gap-4">
        <div>
          <div className="flex items-center justify-between py-6 pl-6">
            <h2 className="text-2xl font-semibold">Cajas Disponibles - Bodega</h2>
            <Button
              variant="primary"
              icon={<Plus size={16} />}
              onClick={() => setSupplyRequestDrawerOpen(true)}
            >
              ¿Qué hay para mí?
            </Button>
          </div>
        </div>

        <div className="flex flex-row items-end justify-between">
          <div className="flex flex-row flex-wrap gap-2">
            <SearchBar className="w-[300px]" />
            <DropDownFilter title="Tipo caja" dropDownValues={centerSupplyRequestTypeOptions} filterName="types" />
            <DropDownFilter title="Centro" dropDownValues={centerOptions} filterName="centerIds" />
            <ClearFiltersButton />
          </div>
          <ColumnFilter columns={mappedColumns} />
        </div>

        <div className="overflow-x-auto">
          <DataTable<ChannelBoxesColumns, unknown>
            columns={columns}
            data={data}
            page={pagination.currentPage}
            pageSize={pagination.pageSize}
            total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
            loading={false}
            baseRedirectUrl="/os/channel-boxes"
            hiddenColumns={hiddenCols}
            hidePagination
          />
        </div>

        <CustomPagination {...pagination} />
      </div>
      <SupplyRequestDrawer
        open={supplyRequestDrawerOpen}
        onOpenChange={setSupplyRequestDrawerOpen}
        centers={centers}
      />
      <ChannelBoxesDetailDrawer
        open={detailDrawerOpen}
        onOpenChange={setDetailDrawerOpen}
        centerSupplyRequestId={selectedSupplyRequestId}
        onStatusUpdate={() => {
          window.location.reload()
        }}
      />
    </>
  )
}

export default ChannelBoxesListTable
