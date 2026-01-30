'use client'

import { InventoryAdjustmentStatus } from 'domain-clean/enums'
import { Plus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { FC, useEffect, useState } from 'react'

import { Button, DataTable, mapColumns, NavigationTab, SubHeader, useFilters } from 'ui'
import CustomPagination from 'ui/components/data-table/custom-pagination'

import { useGetInventoryAdjustmentsListByGroupFetcher } from '../_fetchers/use-list-inventory-adjustments-by-group'
import { getInventoryAdjustmentColumnsData } from '../_utils/get-inventory-adjustment-columns-data'
import { ColumnFilter } from '../../_components/filters/column-filter'
import { SearchBar } from '../../_components/filters/search-filter'
import { DetailInventoryAdjustmentGroupDrawer } from './drawers/deatil-inventory-adjustment-group-drawer'
import { ValidateInventoryAdjustmentGroupDrawer } from './drawers/validate-inventory-adjustment-group-drawer'
import {
  getInventoryAdjustmentGroupColumns,
  InventoryAdjustmentGroupColumns,
} from './inventory-adjustment-groups-list.columns'

interface InventoryAdjustmentGroupListTableProps {
  data: InventoryAdjustmentGroupColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  isNegativeAdjustemnt?: boolean
}

const InventoryAdjustmentGroupListTable: FC<InventoryAdjustmentGroupListTableProps> = ({
  data,
  pagination,
  isNegativeAdjustemnt = true,
}) => {
  const [showValidationDrawer, setShowValidationDrawer] = useState(false)
  const [showDetailDrawer, setShowDetailDrawer] = useState(false)
  const [adjustmentGroupId, setAdjustmentGroupId] = useState<string>()
  const [isValidationEnable, setIsValidationEnable] = useState(false)

  const { data: inventoryAdjustments } =
    useGetInventoryAdjustmentsListByGroupFetcher(adjustmentGroupId)

  const dataAsColumns = getInventoryAdjustmentColumnsData(inventoryAdjustments ?? [])

  const handleValidationActionButton = (id: string) => {
    setAdjustmentGroupId(id)
    if (isValidationEnable) {
      setShowValidationDrawer(true)
    } else {
      setShowDetailDrawer(true)
    }
  }

  const router = useRouter()
  const { getFilter, setFilters } = useFilters()
  const mappedColumns = mapColumns(getInventoryAdjustmentGroupColumns())

  const cols = getFilter('hiddenCols')
  const hiddenCols = cols ? cols.split(',').map((c) => c.trim()) : []

  const tabs = [
    {
      value: 'pendingValidation',
      label: 'Por Validar',
      onClick: () => {
        setFilters({ status: InventoryAdjustmentStatus.PENDING_VALIDATION })
        setIsValidationEnable(true)
      },
    },
    {
      value: isNegativeAdjustemnt ? 'negative' : 'positive',
      label: isNegativeAdjustemnt ? 'Negativos' : 'Positivos',
      onClick: () => {
        setFilters({
          status: `${InventoryAdjustmentStatus.REJECTED},${InventoryAdjustmentStatus.PENDING_VALIDATION}`,
        })
        setIsValidationEnable(false)
      },
    },
    {
      value: 'historic',
      label: 'Históricos',
      onClick: () => {
        setFilters({
          status: undefined,
        })
        setIsValidationEnable(false)
      },
    },
  ]

  useEffect(() => {
    setFilters({ status: InventoryAdjustmentStatus.PENDING_VALIDATION })
    setIsValidationEnable(true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="flex items-center justify-between py-6 pl-6">
          <SubHeader title={isNegativeAdjustemnt ? 'Ajustes negativos' : 'Ajustes positivos'} />
          <div className="flex gap-2">
            {isNegativeAdjustemnt ? (
              <Button
                variant="primary"
                onClick={() => router.push('/adjustments/negative/add')}
                icon={<Plus />}
              >
                Agregar
              </Button>
            ) : (
              <Button
                variant="primary"
                onClick={() => router.push('/adjustments/positive/add')}
                icon={<Plus />}
              >
                Agregar
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5">
        <NavigationTab tabs={tabs} />
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <SearchBar className="w-[240px]" />
          </div>
          <div className="flex justify-end lg:justify-start">
            <ColumnFilter columns={mappedColumns} />
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <DataTable<InventoryAdjustmentGroupColumns, unknown>
          columns={getInventoryAdjustmentGroupColumns(
            handleValidationActionButton,
            isValidationEnable,
          )}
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

      <ValidateInventoryAdjustmentGroupDrawer
        title="Validar"
        groupId={adjustmentGroupId ?? ''}
        open={showValidationDrawer}
        onOpenChange={setShowValidationDrawer}
        data={dataAsColumns}
      />

      <DetailInventoryAdjustmentGroupDrawer
        title="Detalle de Merma"
        open={showDetailDrawer}
        onOpenChange={setShowDetailDrawer}
        data={dataAsColumns}
      />
    </div>
  )
}

export default InventoryAdjustmentGroupListTable
