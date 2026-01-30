'use client'

import { Link, X } from 'lucide-react'
import React, { FC, useState, useTransition } from 'react'
import { DropDownFilter } from 'src/app/(authenticated)/_components/filters/dropdown-filter'
import { distributionChannelTranslation } from 'translations'

import { Button, DataTable, mapColumns, SubHeader, useFilters, useAlertContext } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { createCertificateAction } from '../_actions/create-certificate.action'
import { notRequireCertificateAction } from '../_actions/not-require-certificate.action'
import { transformDataToActionParams } from '../_utils/transform-data-to-action-params'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import {
  PendingEntryDispatchGuideColumn,
  getPendingEntryDispatchGuideColumns,
} from './pending-entry-dispatch-guides-list.column'

interface PendingEntryDispatchGuideListTableProps {
  data: PendingEntryDispatchGuideColumn[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const PendingEntryDispatchGuideListTable: FC<PendingEntryDispatchGuideListTableProps> = ({
  data,
  pagination,
}) => {
  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getPendingEntryDispatchGuideColumns(data))
  const [isPendingAssociateCertificate, startTransitionAssociateCertificate] = useTransition()
  const [isPendingNotRequireCertificate, startTransitionNotRequireCertificate] = useTransition()
  const { showSuccess, showError } = useAlertContext()
  const [selectedRows, setSelectedRows] = useState<PendingEntryDispatchGuideColumn[]>([])
  const [tableKey, setTableKey] = useState(0)

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const channels = Object.entries(distributionChannelTranslation).map(([id, value]) => ({
    id,
    value,
  }))

  const offerorsMap = new Map<string, string>()
  data.forEach((item) => {
    if (item.offerorId) {
      offerorsMap.set(item.offerorId, item.offerorName)
    }
  })
  const offerors = Array.from(offerorsMap.entries()).map(([id, value]) => ({
    id,
    value,
  }))

  const handleAssociateCertificate = () => {
    startTransitionAssociateCertificate(async () => {
      const dataToAction = transformDataToActionParams(selectedRows)

      const result = await createCertificateAction(dataToAction)
      if (result.success) {
        showSuccess('Certificado generado exitosamente', result.message)
        setSelectedRows([])
        setTableKey((prev) => prev + 1)
      } else {
        showError('Error al generar el certificado', result.message)
      }
    })
  }

  const handleNotRequireCertificate = () => {
    startTransitionNotRequireCertificate(async () => {
      const entryDispatchGuideIds = selectedRows.map((item) => item.id)

      const result = await notRequireCertificateAction(entryDispatchGuideIds)
      if (result.success) {
        showSuccess('Guías actualizadas exitosamente', result.message)
        setSelectedRows([])
        setTableKey((prev) => prev + 1)
      } else {
        showError('Error al actualizar las guías', result.message)
      }
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Guías Pendientes de Certificado" />
          <div className="flex gap-2">
            <Button
              variant="secondary"
              onClick={handleAssociateCertificate}
              loading={isPendingAssociateCertificate}
              disabled={isPendingAssociateCertificate || selectedRows.length === 0}
              icon={<Link className="size-4" />}
            >
              Asociar
            </Button>
            <Button
              variant="primary"
              onClick={handleNotRequireCertificate}
              loading={isPendingNotRequireCertificate}
              disabled={isPendingNotRequireCertificate || selectedRows.length === 0}
              icon={<X className="size-4" />}
            >
              No requieren
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          <DropDownFilter title="Canal" dropDownValues={channels} filterName="channels" />
          <DropDownFilter title="Oferente" dropDownValues={offerors} filterName="offerors" />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<PendingEntryDispatchGuideColumn, unknown>
          key={tableKey}
          columns={getPendingEntryDispatchGuideColumns(data)}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
          onSelectedRowsChange={setSelectedRows}
        />
      </div>
      <CustomPagination {...pagination} />
    </div>
  )
}

export default PendingEntryDispatchGuideListTable
