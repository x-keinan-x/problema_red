'use client'

import { Plus } from 'lucide-react'
import { FC, useState } from 'react'

import { Button, DataTable, mapColumns, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { CreateRecursiveModelDrawer } from './drawers/create-recursive-model-drawer'
import { RecursiveModelDetailsDrawer } from './drawers/recursive-model-details-drawer'
import { getRecursiveModelColumns, RecursiveModelColumns } from './recursive-model-list.columns'

interface RecursiveModelListTableProps {
  data: RecursiveModelColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const RecursiveModelListTable: FC<RecursiveModelListTableProps> = ({ data, pagination }) => {
  const [isCreateDrawerOpen, setIsCreateDrawerOpen] = useState<boolean>(false)
  const [isDetailsDrawerOpen, setIsDetailsDrawerOpen] = useState<boolean>(false)
  const [recursiveModelId, setRecursiveModelId] = useState<string>()

  const { getFilter } = useFilters()
  const mappedColumns = mapColumns(getRecursiveModelColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  function showCreateRecursiveModelDrawer() {
    setIsCreateDrawerOpen(true)
  }

  function showRecursiveModelDetailsDrawer(id: string) {
    setRecursiveModelId(id)
    setIsDetailsDrawerOpen(true)
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title="Listado de modelos recursivos" />
          <div className="flex gap-2">
            <Button variant="primary" onClick={showCreateRecursiveModelDrawer}>
              <Plus className="size-4" />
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
        <DataTable<RecursiveModelColumns, unknown>
          columns={getRecursiveModelColumns(undefined, showRecursiveModelDetailsDrawer)}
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

      <CreateRecursiveModelDrawer
        title="Crear un modelo recursivo"
        open={isCreateDrawerOpen}
        onOpenChange={setIsCreateDrawerOpen}
      />

      <RecursiveModelDetailsDrawer
        title="Detalle del modelo recursivo"
        open={isDetailsDrawerOpen}
        onOpenChange={setIsDetailsDrawerOpen}
        recursiveModelId={recursiveModelId}
      />
    </div>
  )
}

export default RecursiveModelListTable
