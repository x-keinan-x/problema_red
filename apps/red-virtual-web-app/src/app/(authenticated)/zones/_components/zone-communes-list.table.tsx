'use client'

import { Commune } from 'domain-clean/enums'
import React, { Dispatch, FC, SetStateAction, useEffect } from 'react'

import { DataTable, H2, useFilters } from 'ui'

import ControlledPagination from '../../_components/filters/controlled/controlled-pagination'
import { ControlledSearchFilter } from '../../_components/filters/controlled/controlled-search-filter'
import { getZoneCommuneColumns, ZoneCommuneColumns } from './zone-communes-list.columns'

interface ZoneCommuneListTableProps {
  data: ZoneCommuneColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  setCurrentPage: Dispatch<SetStateAction<number>>
  setPageSize: Dispatch<SetStateAction<number>>
  searchTerm?: string
  setSearchTerm: Dispatch<SetStateAction<string>>
  onToggleCommune?: (commune: Commune, active: boolean) => void
}

const ZoneCommuneListTable: FC<ZoneCommuneListTableProps> = ({
  data,
  pagination,
  setCurrentPage,
  setPageSize,
  searchTerm,
  setSearchTerm,
  onToggleCommune,
}) => {
  const { getFilter } = useFilters()

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  useEffect(() => {
    setCurrentPage(1)
    setSearchTerm('')
  }, [setCurrentPage, setSearchTerm])

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between">
          <H2 className="text-base">Listado de Comunas / Regiones Asignadas</H2>
          <ControlledSearchFilter
            placeholder="Buscar..."
            searchState={searchTerm}
            setSearchState={setSearchTerm}
            className="w-[300px]"
          />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<ZoneCommuneColumns, unknown>
          columns={getZoneCommuneColumns(onToggleCommune)}
          data={data}
          page={pagination.currentPage}
          pageSize={pagination.pageSize}
          total={pagination.totalCount}
          loading={false}
          hiddenColumns={hiddenCols}
          hidePagination
        />
      </div>

      <ControlledPagination
        {...pagination}
        setPage={setCurrentPage}
        setPageSize={setPageSize}
        showPageSizeSelector={true}
      />
    </div>
  )
}

export default ZoneCommuneListTable
