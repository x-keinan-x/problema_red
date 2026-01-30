'use client'

import { Plus } from 'lucide-react'
import React, { FC, useMemo, useState } from 'react'

import { Button, DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { useGetZoneDetailFetcher } from '../_fetchers/use-get-zone-detail.fetcher'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { ZoneCommunesDrawer } from './drawers/communes-drawer'
import { CreateZoneDrawer } from './drawers/create-zone-drawer'
import { EditZoneDrawer } from './drawers/edit-zone-drawer'
import { getZoneColumns, ZoneColumns } from './zone-list.columns'

interface ZoneListTableProps {
  data: ZoneColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const ZoneListTable: FC<ZoneListTableProps> = ({ data, pagination }) => {
  const [showCreateDrawer, setShowCreateDrawer] = useState(false)
  const [showEditDrawer, setShowEditDrawer] = useState(false)
  const [showCommunesDrawer, setShowCommunesDrawer] = useState(false)
  const [zoneId, setZoneId] = useState<string>()

  function handleShowCreateZoneDrawer() {
    setShowCreateDrawer(true)
  }

  function handleShowEditZoneDrawer(id: string) {
    setZoneId(id)
    setShowEditDrawer(true)
  }

  function handleZoneCommunesDrawer(id: string) {
    setZoneId(id)
    setShowCommunesDrawer(true)
  }

  const { data: zone } = useGetZoneDetailFetcher(zoneId)
  const columns = useMemo(
    () => getZoneColumns(handleShowEditZoneDrawer, undefined, handleZoneCommunesDrawer),
    [],
  )
  const mappedColumns = useMemo(() => mapColumns(columns), [columns])

  const { getFilter } = useFilters()

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de Zonas" />
          <div className="flex gap-2">
            <Button variant="primary" icon={<Plus />} onClick={handleShowCreateZoneDrawer}>
              Agregar
            </Button>
          </div>
        </div>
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
        <DataTable<ZoneColumns, unknown>
          columns={columns}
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

      <CreateZoneDrawer
        title="Crear Zona"
        open={showCreateDrawer}
        onOpenChange={setShowCreateDrawer}
      />

      <EditZoneDrawer
        title="Editar Zona"
        open={showEditDrawer}
        onOpenChange={setShowEditDrawer}
        zoneId={zoneId}
        defaultValues={zone}
      />

      <ZoneCommunesDrawer
        title={`Zona ${zone?.name} - Comunas`}
        open={showCommunesDrawer}
        onOpenChange={setShowCommunesDrawer}
        zoneId={zoneId}
        communesData={zone?.communes ?? []}
      />
    </div>
  )
}

export default ZoneListTable
