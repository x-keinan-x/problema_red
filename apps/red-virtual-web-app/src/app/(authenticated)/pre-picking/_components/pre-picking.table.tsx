'use client'

import { downloadFile } from '@shared-components/export-to-excel-button/_utils/download-file'
import { Printer } from 'lucide-react'
import React, { FC, useState, useTransition } from 'react'
import { base64ToFile } from 'utils'

import { Button, ClearFiltersButton, DataTable, mapColumns, SubHeader, useAlertContext, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { downloadPrePickingAction } from '../_actions/download-pre-picking.action'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DateFilter } from '../../_components/filters/date-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { PrePickingDetailDrawer } from './pre-picking-detail-drawer'
import { getPrePickingColumns, PrePickingColumns } from './pre-picking-list.columns'

interface PrePickingTableProps {
  data: PrePickingColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  withdrawalDate: string
}

const PrePickingTable: FC<PrePickingTableProps> = ({
  data,
  pagination,
  withdrawalDate,
}) => {
  const { getFilter } = useFilters()
  const [selectedLocationForDetail, setSelectedLocationForDetail] = useState<PrePickingColumns | null>(null)
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []
  const { showError } = useAlertContext()

  const handleDetail = (id: string) => {
    const location = data.find((item) => item.id === id)
    if (location) {
      setSelectedLocationForDetail(location)
      setIsDetailDrawerOpen(true)
    }
  }

  const handleDownloadPrePicking = async () => {
    startTransition(async () => {
      const result = await downloadPrePickingAction(withdrawalDate)

      if (!result.success || !result.data) {
        showError('Error al descargar el pre picking', result.message)

        return
      }

      const file = base64ToFile(result.data.content, result.data.filename, result.data.type)
      downloadFile(file)
    })
  }

  const mappedColumns = mapColumns(getPrePickingColumns(handleDetail))

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Pre Picking" />
          <Button 
            variant="primary" 
            onClick={handleDownloadPrePicking} 
            icon={<Printer size={16} />}
            loading={isPending}
            disabled={data.length === 0}
          >
            Imprimir
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          <DateFilter filterName="withdrawalDate" subtitle="Fecha de retiro" />
          <ClearFiltersButton />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <DataTable<PrePickingColumns, unknown>
          columns={getPrePickingColumns(handleDetail)}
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

      <PrePickingDetailDrawer
        open={isDetailDrawerOpen}
        onOpenChange={setIsDetailDrawerOpen}
        locationId={selectedLocationForDetail?.id}
        locationName={selectedLocationForDetail?.locationName}
        withdrawalDate={withdrawalDate}
      />
    </div>
  )
}

export default PrePickingTable
