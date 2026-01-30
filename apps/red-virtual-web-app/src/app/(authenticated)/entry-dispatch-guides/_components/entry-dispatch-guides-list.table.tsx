'use client'

import { Plus } from 'lucide-react'
import React, { FC, useState } from 'react'
import { booleanToText, entryDispatchGuideStatusTranslation } from 'translations'

import { Button, DataTable, mapColumns, SubHeader, useFilters, useAlertContext } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { downloadCertificateAction } from '../_actions/download-certificate.action'
import { useGetEntryDispatchGuideById } from '../_fetchers/use-get-entry-dispatch-guide.fetcher'
import {
  getClassNameByText,
  getStatusToClassName,
} from '../_utils/entry-dispatch-guide-status.utils'
import { mapEntryDispatchGuideDetailsToKeyValuePair } from '../_utils/map-entry-dispatch-guide-details-to-key-value-pair'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateEntryDispatchGuideDrawer } from './drawers/create-entry-dispatch-guide-drawer'
import { EditEntryDispatchGuideDrawer } from './drawers/edit-entry-dispatch-guide-drawer'
import {
  EntryDispatchGuideColumns,
  getEntryDispatchGuideColumns,
} from './entry-dispatch-guides-list.column'

interface EntryDispatchGuideListTableProps {
  data: EntryDispatchGuideColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const EntryDispatchGuideListTable: FC<EntryDispatchGuideListTableProps> = ({
  data,
  pagination,
}) => {
  const [createDrawerOpen, setCreateDrawerOpen] = useState(false)
  const [editDrawerOpen, setEditDrawerOpen] = useState(false)
  const [entryDispatchGuideId, setEntryDispatchGuideId] = useState<string>()

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getEntryDispatchGuideColumns())
  const { showError } = useAlertContext()

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const status = Object.entries(entryDispatchGuideStatusTranslation).map(([id, value]) => ({
    id,
    value,
  }))

  const booleanOptions = [
    { id: 'true', value: booleanToText(true) },
    { id: 'false', value: booleanToText(false) },
  ]

  const { data: entryDispatchGuide, isLoading } = useGetEntryDispatchGuideById(entryDispatchGuideId)

  function showCreateEntryDispatchGuideDrawer() {
    setCreateDrawerOpen(true)
  }

  function showEditEntryDispatchGuideDrawer(id: string) {
    setEditDrawerOpen(true)
    setEntryDispatchGuideId(id)
  }

  const handleDownloadCertificate = async (id: string) => {
    try {
      const result = await downloadCertificateAction(id)
      if (result.downloadUrl) {
        window.location.href = result.downloadUrl
      } else {
        showError('Error al descargar el certificado', result.message)
      }
    } catch (error) {
      showError(
        'Error al descargar el certificado',
        error instanceof Error ? error.message : 'Error desconocido',
      )
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Guías de Despacho de Entrada" />
          <div className="flex gap-2">
            <Button variant="primary" icon={<Plus />} onClick={showCreateEntryDispatchGuideDrawer}>
              Agregar
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <SearchBar className="w-[240px]" />
            <DropDownFilter title="Estado" dropDownValues={status} filterName="status" />
            <DropDownFilter
              title="Requiere Reemisión"
              dropDownValues={booleanOptions}
              filterName="requiresReissue"
              singleSelect
            />
            <DropDownFilter
              title="Requiere Certificado"
              dropDownValues={booleanOptions}
              filterName="requiresOfferorCertificate"
              singleSelect
            />
          </div>
          <div className="flex justify-end lg:justify-start">
            <ColumnFilter columns={mappedColumns} />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<EntryDispatchGuideColumns, unknown>
          columns={getEntryDispatchGuideColumns(
            handleDownloadCertificate,
            showEditEntryDispatchGuideDrawer,
          )}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
          legend={{
            valueKey: 'status',
            getValueToClassName: getStatusToClassName,
            valueMapper: entryDispatchGuideStatusTranslation,
            getClassNameByText,
          }}
        />
      </div>
      <CustomPagination {...pagination} />

      <CreateEntryDispatchGuideDrawer
        title="Ingreso de Guía"
        open={createDrawerOpen}
        onOpenChange={setCreateDrawerOpen}
      />

      <EditEntryDispatchGuideDrawer
        entryDispatchGuideData={mapEntryDispatchGuideDetailsToKeyValuePair(entryDispatchGuide)}
        offerorId={entryDispatchGuide?.offerorId ?? undefined}
        title="Editar Guía Despacho"
        open={editDrawerOpen}
        onOpenChange={setEditDrawerOpen}
        isLoading={isLoading}
        entryDispatchGuide={entryDispatchGuide}
      />
    </div>
  )
}

export default EntryDispatchGuideListTable
