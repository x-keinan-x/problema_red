'use client'

import React, { useState, useMemo } from 'react'

import { DataTable } from 'ui'

import ControlledPagination from '../../../_components/filters/controlled/controlled-pagination'
import { ControlledSearchFilter } from '../../../_components/filters/controlled/controlled-search-filter'
import { getEntryDispatchGuideItemsColumns, EntryDispatchGuideItemColumns } from './entry-dispatch-guide-items.columns'

interface EntryDispatchGuideItemsTableProps {
  items: EntryDispatchGuideItemColumns[]
}

export const EntryDispatchGuideItemsTable = ({
  items,
}: EntryDispatchGuideItemsTableProps) => {
  const [page, setPage] = useState<number>(1)
  const [pageSize, setPageSize] = useState<number>(5)
  const [searchFilter, setSearchFilter] = useState<string>('')

  const filteredItems = useMemo(() => {
    if (!searchFilter) return items

    const searchLower = searchFilter.toLowerCase()

    return items.filter((item) =>
      item.skuGlossary.toLowerCase().includes(searchLower)
    )
  }, [items, searchFilter])

  const paginatedItems = useMemo(() => {
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize

    return filteredItems.slice(startIndex, endIndex)
  }, [filteredItems, page, pageSize])

  const totalCount = filteredItems.length
  const paginationData = {
    currentPage: page,
    totalCount,
    pageSize,
  }

  const columns = getEntryDispatchGuideItemsColumns()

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
        data={paginatedItems}
        page={paginationData.currentPage}
        pageSize={paginationData.pageSize}
        total={paginationData.totalCount}
        loading={false}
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
