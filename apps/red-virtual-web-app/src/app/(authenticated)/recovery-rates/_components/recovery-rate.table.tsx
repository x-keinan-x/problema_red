'use client'

import React, { FC, useState } from 'react'

import { DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { useGetRecoveryRateStatsFetcher } from '../_fetchers/use-get-recovery-rate-stats'
import {
  getClassNameByText,
  getExceptionBooleanToClassName,
  getExceptionValueMapper,
} from '../_utils/legend-mappers'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { EditRecoveryRateDrawer } from './drawers/edit-recovery-rate-drawer'
import {
  EXCEPTION_COLUMN_ID,
  getRecoveryRateColumns,
  RecoveryRateColumns,
} from './recovery-rate-list.columns'
import { RecoveryRateStats } from './recovery-rate-stats'

interface RecoveryRateListTableProps {
  data: RecoveryRateColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const RecoveryRateListTable: FC<RecoveryRateListTableProps> = ({ data, pagination }) => {
  const [editDefaultValues, setEditDefaultValues] = useState<Partial<RecoveryRateColumns>>()

  const { data: recoveryRateStats } = useGetRecoveryRateStatsFetcher()

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getRecoveryRateColumns(setEditDefaultValues)).filter(
    (col) => col.id !== EXCEPTION_COLUMN_ID,
  )

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
      <div>
        <SubHeader title="Listado de Tasa de recuperación por SKU" className="py-6 pl-6" />
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<RecoveryRateColumns, unknown>
          columns={getRecoveryRateColumns(setEditDefaultValues)}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={[...hiddenCols, EXCEPTION_COLUMN_ID]}
          hidePagination
          legend={{
            valueKey: EXCEPTION_COLUMN_ID,
            getValueToClassName: getExceptionBooleanToClassName,
            valueMapper: getExceptionValueMapper,
            getClassNameByText,
          }}
        />
      </div>
      <CustomPagination {...pagination} />

      <EditRecoveryRateDrawer
        title="Editar Tasa de Recuperación"
        open={!!editDefaultValues}
        onOpenChange={() => setEditDefaultValues(undefined)}
        defaultValues={editDefaultValues}
      />
      <RecoveryRateStats stats={recoveryRateStats} />
    </div>
  )
}

export default RecoveryRateListTable
