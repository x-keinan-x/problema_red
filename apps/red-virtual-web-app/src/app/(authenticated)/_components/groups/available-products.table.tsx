'use client'

import React, { useState } from 'react'

import { DataTable, Button } from 'ui'

import { useListAvailableProductsFetcher } from '../../products/_fetchers/use-list-available-products.fetcher'
import ControlledPagination from '../filters/controlled/controlled-pagination'
import { ControlledSearchFilter } from '../filters/controlled/controlled-search-filter'
import { getAvailableProductsColumns } from './available-products.columns'

interface AvailableProductsTableProps {
  complementaryGroupId?: string
  substituteGroupId?: string
  selectedProducts: string[]
  onSelectionChange: (selectedProducts: string[]) => void
  onSaveSelected?: () => void
}

export const AvailableProductsTable = ({
  complementaryGroupId,
  substituteGroupId,
  selectedProducts,
  onSelectionChange,
  onSaveSelected,
}: AvailableProductsTableProps) => {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [searchFilter, setSearchFilter] = useState<string>('')

  const { data, isLoading } = useListAvailableProductsFetcher({
    substituteGroupId,
    complementaryGroupId,
    isFood: false,
    page,
    pageSize,
    search: searchFilter,
  })

  const products = data?.products || []
  const paginationData = data?.pagination || {
    currentPage: page,
    totalCount: 0,
    pageSize,
  }

  const handleSelectProduct = (productId: string, checked: boolean) => {
    if (checked) {
      onSelectionChange([...selectedProducts, productId])
    } else {
      onSelectionChange(selectedProducts.filter((id) => id !== productId))
    }
  }

  const columns = getAvailableProductsColumns(selectedProducts, handleSelectProduct)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <ControlledSearchFilter
          searchState={searchFilter}
          setSearchState={setSearchFilter}
          placeholder="Buscar productos..."
          className="w-60"
        />
        {onSaveSelected && (
          <Button
            variant="primary"
            size="sm"
            disabled={selectedProducts.length === 0}
            onClick={() => onSaveSelected?.()}
          >
            Guardar cambios {selectedProducts.length > 0 ? `(${selectedProducts.length})` : ''}
          </Button>
        )}
      </div>

      <DataTable
        columns={columns}
        data={products}
        page={paginationData.currentPage}
        pageSize={paginationData.pageSize}
        total={paginationData.totalCount}
        loading={isLoading}
        hidePagination
        tableMinWidthClass="min-w-full"
      />

      <ControlledPagination
        {...paginationData}
        setPage={setPage}
        setPageSize={setPageSize}
        showPageSizeSelector={true}
      />
    </div>
  )
}
