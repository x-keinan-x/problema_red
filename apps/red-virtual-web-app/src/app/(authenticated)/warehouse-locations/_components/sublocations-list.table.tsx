'use client'

import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { Button, DataTable, H2, Card, CardHeader, CardContent } from 'ui'

import { useListPaginatedSublocationsFetcher } from '../_fetchers/use-list-paginated-sublocations.fetcher'
import ControlledPagination from '../../_components/filters/controlled/controlled-pagination'
import { SublocationForm } from './sublocation-form'
import { getSublocationsColumns, SublocationsColumns } from './sublocations-list.columns'

interface SublocationsListTableProps {
  warehouseLocationId?: string
  onSkuCountClick?: () => void
}

export function SublocationsListTable({ warehouseLocationId, onSkuCountClick }: SublocationsListTableProps) {
  const [showForm, setShowForm] = useState(false)
  const [selectedSublocation, setSelectedSublocation] = useState<SublocationsColumns | null>(null)
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(10)
  const queryClient = useQueryClient()

  const { data, isLoading } = useListPaginatedSublocationsFetcher({
    warehouseLocationId: warehouseLocationId || '',
    page,
    pageSize,
  })

  const sublocations = data?.warehouseSublocations || []
  const paginationData = data?.pagination || {
    currentPage: page,
    totalCount: 0,
    pageSize,
  }

  const sublocationsColumns: SublocationsColumns[] = sublocations.map((sublocation) => ({
    id: sublocation.id,
    name: sublocation.name,
    abbreviation: sublocation.abbreviation,
    isActive: sublocation.isActive,
    inventoryItemsCount: sublocation.inventoryItemsCount,
  }))

  const handleAdd = () => {
    setSelectedSublocation(null)
    setShowForm(true)
  }

  const handleEdit = (id: string) => {
    const sublocation = sublocationsColumns.find((item) => item.id === id)
    if (sublocation) {
      setSelectedSublocation(sublocation)
      setShowForm(true)
    }
  }

  const handleSuccess = () => {
    setShowForm(false)
    setSelectedSublocation(null)
    queryClient.invalidateQueries({ queryKey: ['warehouse-sublocations', warehouseLocationId] })
  }

  const handleCancel = () => {
    setShowForm(false)
    setSelectedSublocation(null)
  }

  const isEdit = !!selectedSublocation

  return (
    <div className="flex flex-col gap-5">
      {showForm && (
        <SublocationForm
          onSuccess={handleSuccess}
          onCancel={handleCancel}
          defaultValues={selectedSublocation ? {
            id: selectedSublocation.id,
            name: selectedSublocation.name,
            abbreviation: selectedSublocation.abbreviation,
            isActive: selectedSublocation.isActive,
          } : undefined}
          isEdit={isEdit}
          warehouseLocationId={warehouseLocationId}
        />
      )}
      <Card className="gap-5 p-5">
        <CardHeader className="p-0">
          <H2 className="text-base font-semibold">Listado de SubUbicaciones</H2>
        </CardHeader>
        <CardContent className="p-0">
          <div className="w-full overflow-hidden">
            <DataTable<SublocationsColumns, unknown>
              columns={getSublocationsColumns(handleEdit, onSkuCountClick)}
              data={sublocationsColumns}
              page={paginationData.currentPage}
              pageSize={paginationData.pageSize}
              total={paginationData.totalCount}
              loading={isLoading}
              hidePagination
              border={false}
              tableMinWidthClass="min-w-0"
            />
          </div>
          {paginationData.totalCount > pageSize && (
            <div className="mt-4 flex justify-end">
              <ControlledPagination
                currentPage={paginationData.currentPage}
                totalCount={paginationData.totalCount}
                pageSize={paginationData.pageSize}
                setPage={setPage}
                setPageSize={setPageSize}
                showPageSizeSelector={true}
              />
            </div>
          )}
        </CardContent>
      </Card>
      <div className="flex justify-end pr-3">
        <Button variant="primary" onClick={handleAdd}>
          Agregar
        </Button>
      </div>
    </div>
  )
}
