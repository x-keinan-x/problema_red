'use client'

import { RequiresSelectionItemStatus } from 'domain-clean/enums'
import { Box } from 'lucide-react'
import React, { FC, useEffect, useState } from 'react'
import { requiresSelectionItemStatusTranslation } from 'translations'

import { DataTable, mapColumns, NavigationTab, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { useGetRequiresSelectionCountByAdjustmentTypeFetcher } from '../_fetchers/use-get-requires-selection-item-count-by-adjustment-types'
import { useGetRequiresSelectionItemStatsFetcher } from '../_fetchers/use-get-requires-selection-item-stats'
import { useGetRequiresSelectionItemByIdFetcher } from '../_fetchers/use-get-requires-selection-item.fetcher'
import { getProcessingTimeValues } from '../_utils/get-processing-time-values'
import { mapRequiresSelectionItemStats } from '../_utils/map-requires-selection-stats-rows-data'
import {
  getClassNameByText,
  getStatusToClassName,
} from '../_utils/requires-selection-item-status.utils'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { DropDownFilter } from '../../_components/filters/dropdown-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { AddSelectedItemDrawer } from './drawers/add-selected-item-drawer'
import { AdjustRequiresSelectionItemDrawer } from './drawers/adjust-requires-selection-item-drawer'
import { DetailsDrawer } from './drawers/details-drawer'
import { UpdateProcessingTimeDrawer } from './drawers/update-processing-time-drawer'
import { RequiresSelectionItemStats } from './requires-selection-items-stats'
import {
  getRequiresSelectionColumns,
  RequiresSelectionColumns,
} from './requires-selection-list.columns'

interface RequiresSelectionListTableProps {
  data: RequiresSelectionColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
}

const RequiresSelectionListTable: FC<RequiresSelectionListTableProps> = ({ data, pagination }) => {
  const [showSelectedItemDetailsDrawer, setShowSelectedItemDetailsDrawer] = useState(false)
  const [showAddSelectedItemDrawer, setShowAddSelectedItemDrawer] = useState(false)
  const [showAdjustRequiresSelectionItemDrawer, setShowAdjustRequiresSelectionItemDrawer] =
    useState(false)
  const [showUpdateProcessingTimeDrawer, setShowUpdateProcessingTimeDrawer] = useState(false)
  const [isNegativeAdjustment, setIsNegativeAdjustment] = useState(true)
  const [requiresSelectionItemId, setRequiresSelectionItemId] = useState<string>()
  const [isEditable, setIsEditable] = useState(false)

  const { getFilter, setFilters } = useFilters()

  const mappedColumns = mapColumns(getRequiresSelectionColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const { data: requiresSelectionItem } =
    useGetRequiresSelectionItemByIdFetcher(requiresSelectionItemId)

  const processingTimeValues = getProcessingTimeValues(requiresSelectionItem)

  const { data: requiresSelectionItemStats, isLoading } = useGetRequiresSelectionItemStatsFetcher()

  const { data: requiresSelectionItemCountByAdjustmentType } =
    useGetRequiresSelectionCountByAdjustmentTypeFetcher(requiresSelectionItemId)

  const statsRowData = mapRequiresSelectionItemStats({
    quantity: requiresSelectionItem?.quantity ?? 0,
    selectedAmount: requiresSelectionItem?.selectedAmount ?? 0,
    countPositive: requiresSelectionItemCountByAdjustmentType?.countPositive ?? 0,
    countNegative: requiresSelectionItemCountByAdjustmentType?.countNegative ?? 0,
    icon: Box,
  })

  const handleShowSelectedItemDetails = (id: string) => {
    setRequiresSelectionItemId(id)
    setShowSelectedItemDetailsDrawer(true)
  }

  const handleAddSelectedItem = (id: string) => {
    setRequiresSelectionItemId(id)
    setShowAddSelectedItemDrawer(true)
  }

  const handleAdjustNegativeRequiresSelectionItem = (id: string) => {
    setRequiresSelectionItemId(id)
    setIsNegativeAdjustment(true)
    setShowAdjustRequiresSelectionItemDrawer(true)
  }

  const handleAdjustPositiveRequiresSelectionItem = (id: string) => {
    setRequiresSelectionItemId(id)
    setIsNegativeAdjustment(false)
    setShowAdjustRequiresSelectionItemDrawer(true)
  }

  const handleUpdateProcessingTime = (id: string) => {
    setRequiresSelectionItemId(id)
    setShowUpdateProcessingTimeDrawer(true)
  }

  const statusOptions = Object.values(RequiresSelectionItemStatus).map((status) => ({
    id: status,
    value: requiresSelectionItemStatusTranslation[status],
  }))

  const tabs = [
    {
      value: 'pending',
      label: 'Pendientes',
      onClick: () => {
        setFilters({
          status: `${RequiresSelectionItemStatus.PENDING},${RequiresSelectionItemStatus.IN_PROGRESS}`,
        })
        setIsEditable(true)
      },
    },

    {
      value: 'historic',
      label: 'Históricos',
      onClick: () => {
        setFilters({
          status: undefined,
        })
        setIsEditable(false)
      },
    },
  ]

  useEffect(() => {
    setFilters({
      status: `${RequiresSelectionItemStatus.IN_PROGRESS},${RequiresSelectionItemStatus.PENDING}`,
    })
    setIsEditable(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex flex-col gap-4">
      <NavigationTab tabs={tabs} />

      <div>
        <SubHeader title="Requiere Selección" className="py-6 pl-6" />
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <SearchBar className="w-[240px]" />
          <DropDownFilter
            title="Estado"
            dropDownValues={statusOptions}
            filterName="status"
          />
        </div>
        <div className="flex justify-end lg:justify-start">
          <ColumnFilter columns={mappedColumns} />
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<RequiresSelectionColumns, unknown>
          columns={getRequiresSelectionColumns(
            handleShowSelectedItemDetails,
            handleAddSelectedItem,
            handleAdjustNegativeRequiresSelectionItem,
            handleAdjustPositiveRequiresSelectionItem,
            handleUpdateProcessingTime,
            isEditable,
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
            valueMapper: requiresSelectionItemStatusTranslation,
            getClassNameByText,
          }}
        />
      </div>
      <CustomPagination {...pagination} />

      <RequiresSelectionItemStats stats={requiresSelectionItemStats} isLoading={isLoading} />

      <AddSelectedItemDrawer
        title="Ver detalles"
        requiresSelectionItemId={requiresSelectionItemId}
        open={showAddSelectedItemDrawer}
        onOpenChange={setShowAddSelectedItemDrawer}
        itemData={requiresSelectionItem}
        items={statsRowData}
      />

      <AdjustRequiresSelectionItemDrawer
        title="Ver detalles"
        isNegativeAdjustment={isNegativeAdjustment}
        open={showAdjustRequiresSelectionItemDrawer}
        onOpenChange={setShowAdjustRequiresSelectionItemDrawer}
        itemData={requiresSelectionItem}
        items={statsRowData}
        requiresSelectionItemId={requiresSelectionItemId}
      />

      <DetailsDrawer
        title="Ver detalles"
        open={showSelectedItemDetailsDrawer}
        onOpenChange={setShowSelectedItemDetailsDrawer}
        items={statsRowData}
        requiresSelectionItemId={requiresSelectionItemId}
        processingTimeValues={processingTimeValues}
      />

      <UpdateProcessingTimeDrawer
        title="Reporte tiempo de procesamiento"
        open={showUpdateProcessingTimeDrawer}
        onOpenChange={setShowUpdateProcessingTimeDrawer}
        requiresSelectionItemId={requiresSelectionItemId}
        defaultValues={processingTimeValues}
      />
    </div>
  )
}

export default RequiresSelectionListTable
