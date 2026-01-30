'use client'

import { downloadFile } from '@shared-components/export-to-excel-button/_utils/download-file'
import { Printer } from 'lucide-react'
import { useMemo, useState, useTransition } from 'react'
import { base64ToFile } from 'utils'

import { Button, DataTable, SubHeader, useAlertContext, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { downloadPickingAction } from '../_actions/download-picking.action'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DateFilter } from '../../_components/filters/date-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { getPickingColumns, PickingColumns } from './picking-list.columns'

interface PickingListTableProps {
  data: PickingColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  centerGroups: { value: string; label: string }[]
}

const PickingListTable: React.FC<PickingListTableProps> = ({ data, pagination, centerGroups }) => {
  const { getFilter } = useFilters()
  const [isPending, startTransition] = useTransition()
  const { showError } = useAlertContext()
  const [selectedRows, setSelectedRows] = useState<PickingColumns[]>([])
  const [tableKey, setTableKey] = useState(0)

  const columns = getPickingColumns(centerGroups)

  const sortedData = useMemo(() => {
    const centerGroupMap = new Map(centerGroups.map((g) => [g.value, g.label]))

    return [...data].sort((a, b) => {
      const hasGroupA = !!a.centerGroupId
      const hasGroupB = !!b.centerGroupId

      if (!hasGroupA && !hasGroupB) return 0
      if (!hasGroupA) return -1
      if (!hasGroupB) return 1

      const groupNameA = centerGroupMap.get(a.centerGroupId!) || ''
      const groupNameB = centerGroupMap.get(b.centerGroupId!) || ''

      return groupNameA.localeCompare(groupNameB)
    })
  }, [data, centerGroups])

  const mappedColumns = columns
    .filter((col) => !!col.id && col.id !== 'select')
    .map((col) => ({ id: col.id ?? '', value: String(col.header) }))

  const hiddenCols =
    getFilter('hiddenCols')
      ?.split(',')
      .map((c) => c.trim()) || []

  const withdrawalDate = getFilter('withdrawalDate') || new Date().toISOString()

  const handleDownloadPicking = async () => {
    if (selectedRows.length === 0) {
      showError('Error', 'Debes seleccionar al menos una solicitud')

      return
    }

    const selectedGroupIds = new Set(
      selectedRows.map((row) => row.centerGroupId || `no-group-${row.centerId}`)
    )

    if (selectedGroupIds.size > 10) {
      showError('Error', 'Solo puedes seleccionar hasta 10 grupos')

      return
    }

    startTransition(async () => {
      const requestIds = selectedRows.map((row) => row.id)
      const groupsMap: Record<string, string> = {}

      centerGroups.forEach((group) => {
        groupsMap[group.value] = group.label
      })

      const result = await downloadPickingAction({ withdrawalDate, requestIds, groupsMap })

      if (!result.success || !result.data) {
        showError('Error al generar los PDFs de picking', result.message)

        return
      }

      for (const fileData of result.data) {
        const file = base64ToFile(fileData.content, fileData.filename, fileData.type)
        downloadFile(file)
      }

      setSelectedRows([])
      setTableKey((prev) => prev + 1)
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Impresión Picking" />
          <Button
            variant="primary"
            icon={<Printer size={16} />}
            onClick={handleDownloadPicking}
            loading={isPending}
            disabled={selectedRows.length === 0}
          >
            Imprimir
          </Button>
        </div>
      </div>

      <div className="flex flex-row items-end justify-between">
        <div className="flex flex-row gap-2">
          <SearchBar className="w-[300px]" />
          <DateFilter filterName="withdrawalDate" subtitle="Fecha retiro" />
        </div>
        <ColumnFilter columns={mappedColumns} />
      </div>

      <div className="overflow-x-auto">
        <DataTable<PickingColumns, unknown>
          key={tableKey}
          columns={columns}
          data={sortedData}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount / Math.max(pagination.pageSize, 1)}
          loading={false}
          baseRedirectUrl="/picking"
          hiddenColumns={hiddenCols}
          hidePagination
          onSelectedRowsChange={setSelectedRows}
        />
      </div>

      <CustomPagination {...pagination} />
    </div>
  )
}

export default PickingListTable
