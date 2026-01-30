'use client'

import { Plus } from 'lucide-react'
import React, { FC, useState } from 'react'

import { DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../../_components/filters/column-filter'
import { SearchBar } from '../../../_components/filters/search-filter'
import { CreateRecoveryRateExemptionRequestDrawer } from './drawers/create-recovery-rate-exemption-request-drawer'
import { ValidateEntryRecoveryRateExemptionRequestDrawer } from './drawers/validate-entry-recovery-rate-exemption-request-drawer'
import { ValidateExitRecoveryRateExemptionRequestDrawer } from './drawers/validate-exit-recovery-rate-exemption-request-drawer'
import { getRecoveryRateExemptionColumns, RecoveryRateExemptionColumns } from './recovery-rate-exemption-list.columns'

interface RecoveryRateExemptionListTableProps {
  entryRecoveryRateExemptionRequestsDataToTable: RecoveryRateExemptionColumns[]
  entryRecoveryRateExemptionRequestsPagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  exitRecoveryRateExemptionRequestsDataToTable: RecoveryRateExemptionColumns[]
  exitRecoveryRateExemptionRequestsPagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const RecoveryRateExemptionListTable: FC<RecoveryRateExemptionListTableProps> = ({
  entryRecoveryRateExemptionRequestsDataToTable,
  entryRecoveryRateExemptionRequestsPagination,
  exitRecoveryRateExemptionRequestsDataToTable,
  exitRecoveryRateExemptionRequestsPagination,
}) => {
  const [activeTab, setActiveTab] = useState<'entry' | 'exit'>('entry')
  const [openCreate, setOpenCreate] = useState(false)
  const [selectedId, setSelectedId] = useState<string>()
  const [openValidate, setOpenValidate] = useState(false)

  const { getFilter } = useFilters()

  const handleViewDetails = (id: string) => {
    setSelectedId(id)
    setOpenValidate(true)
  }

  const entryMappedColumns = mapColumns(getRecoveryRateExemptionColumns({ entityColumn: 'offerorName' }, handleViewDetails))
  const exitMappedColumns = mapColumns(getRecoveryRateExemptionColumns({ entityColumn: 'centerName' }, handleViewDetails))

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
       <div>
        <SubHeader 
          title="Listado de Solicitudes de Excepción de Tasa de Recuperación" 
          className="py-6 pl-6"
          actions={[
            {
              id: 'create',
              label: 'Crear',
              variant: 'primary',
              icon: Plus,
              onClick: () => setOpenCreate(true),
            },
          ]}
        />
      </div>
      <div className="flex gap-3 px-6">
        <button
          onClick={() => setActiveTab('entry')}
          className={`border-b-2 pb-2 text-sm font-medium transition-colors ${
            activeTab === 'entry'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Guías de Entrada
        </button>
        <button
          onClick={() => setActiveTab('exit')}
          className={`border-b-2 pb-2 text-sm font-medium transition-colors ${
            activeTab === 'exit'
              ? 'border-black text-black'
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Guías de Salida
        </button>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={activeTab === 'entry' ? entryMappedColumns : exitMappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        {activeTab === 'entry' ? (
          <DataTable<RecoveryRateExemptionColumns, unknown>
            columns={getRecoveryRateExemptionColumns({ entityColumn: 'offerorName' }, handleViewDetails)}
            data={entryRecoveryRateExemptionRequestsDataToTable}
            page={entryRecoveryRateExemptionRequestsPagination.currentPage}
            pageSize={entryRecoveryRateExemptionRequestsPagination.pageSize}
            total={entryRecoveryRateExemptionRequestsPagination.totalCount}
            loading={false}
            hiddenColumns={[...hiddenCols]}
            hidePagination
          />
        ) : (
          <DataTable<RecoveryRateExemptionColumns, unknown>
            columns={getRecoveryRateExemptionColumns({ entityColumn: 'centerName' }, handleViewDetails)}
            data={exitRecoveryRateExemptionRequestsDataToTable}
            page={exitRecoveryRateExemptionRequestsPagination.currentPage}
            pageSize={exitRecoveryRateExemptionRequestsPagination.pageSize}
            total={exitRecoveryRateExemptionRequestsPagination.totalCount}
            loading={false}
            hiddenColumns={[...hiddenCols]}
            hidePagination
          />
        )}
      </div>
      <CustomPagination {...(activeTab === 'entry' ? entryRecoveryRateExemptionRequestsPagination : exitRecoveryRateExemptionRequestsPagination)} />
      <CreateRecoveryRateExemptionRequestDrawer open={openCreate} onOpenChange={setOpenCreate} />
      {selectedId && (
        activeTab === 'entry' ? (
          <ValidateEntryRecoveryRateExemptionRequestDrawer
            open={openValidate}
            onOpenChange={setOpenValidate}
            id={selectedId}
          />
        ) : (
          <ValidateExitRecoveryRateExemptionRequestDrawer
            open={openValidate}
            onOpenChange={setOpenValidate}
            id={selectedId}
          />
        )
      )}
    </div>
  )
}

export default RecoveryRateExemptionListTable
