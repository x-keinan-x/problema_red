'use client'

import React, { useState } from 'react'

import { DataTable } from 'ui'

import { useListSubstituteGroupProductsFetcher } from '../_fetchers/use-list-substitute-group-products.fetcher'
import ControlledPagination from '../../_components/filters/controlled/controlled-pagination'
import { ControlledSearchFilter } from '../../_components/filters/controlled/controlled-search-filter'
import { getSubstituteGroupProductsColumns } from './substitute-group-products.columns'

interface SubstituteGroupProductsTableProps {
  groupId?: string
  onRemove?: (productId: string) => void
}

export const SubstituteGroupProductsTable = ({ groupId, onRemove }: SubstituteGroupProductsTableProps) => {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [searchFilter, setSearchFilter] = useState<string>('')

  const { data, isLoading } = useListSubstituteGroupProductsFetcher({
    substituteGroupId: groupId || '',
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

  const columns = getSubstituteGroupProductsColumns(onRemove)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <ControlledSearchFilter
          searchState={searchFilter}
          setSearchState={setSearchFilter}
          placeholder="Buscar productos..."
          className="w-60"
        />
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
