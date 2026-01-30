'use client'

import { ExportToExcelButton } from '@shared-components/export-to-excel-button'
import { CenterWithRelations } from 'domain-clean/center/center.entity'
import { ExportableEntity } from 'domain-clean/enums/exportable-entity'
import { Loader2, Info } from 'lucide-react'
import React, { useState, useMemo } from 'react'

import { Card, H2, Accordion, AccordionItem, AccordionTrigger, AccordionContent, DataTable } from 'ui'

import { useListPaginatedCenterInventoryItemsFetcher } from '../../_fetchers/use-list-paginated-center-inventory-items.fetcher'
import ControlledPagination from '../../../_components/filters/controlled/controlled-pagination'
import {
  CenterInventoryItemData,
  getCenterInventoryColumns,
  getCenterNonFoodInventoryColumns,
} from './center-inventory-list.columns'
import { DrawerMode } from './edit-center-drawer'

interface CenterInventoryTableProps {
  data: CenterWithRelations
  loading?: boolean
  mode?: DrawerMode
  onCenterInfoChange?: () => void
}

const mapToInventoryItemData = (item: {
  id: string
  dueDate: string | null
  deliveryDate: string | null
  stock: number
  daysCovered: number
  warehouseInventoryItem?: {
    SKU?: {
      internalSkuDetail?: {
        gloss: string | null
      } | null
    } | null
  } | null
}): CenterInventoryItemData => ({
  id: item.id,
  product: item.warehouseInventoryItem?.SKU?.internalSkuDetail?.gloss || '-',
  dueDate: item.dueDate || null,
  deliveryDate: item.deliveryDate || null,
  stock: item.stock || null,
  daysCovered: item.daysCovered || null,
})

export function CenterInventoryTable({ data, loading }: CenterInventoryTableProps) {
  const [assignedFoodPage, setAssignedFoodPage] = useState(1)
  const [assignedFoodPageSize, setAssignedFoodPageSize] = useState(10)
  const [allFoodPage, setAllFoodPage] = useState(1)
  const [allFoodPageSize, setAllFoodPageSize] = useState(10)
  const [assignedNonFoodPage, setAssignedNonFoodPage] = useState(1)
  const [assignedNonFoodPageSize, setAssignedNonFoodPageSize] = useState(10)
  const [allNonFoodPage, setAllNonFoodPage] = useState(1)
  const [allNonFoodPageSize, setAllNonFoodPageSize] = useState(10)

  const { data: assignedFoodData, isLoading: isLoadingAssignedFood } =
    useListPaginatedCenterInventoryItemsFetcher({
      centerId: data.id,
      page: assignedFoodPage,
      pageSize: assignedFoodPageSize,
      isFood: true,
      isAssigned: true,
    })

  const { data: allFoodData, isLoading: isLoadingAllFood } =
    useListPaginatedCenterInventoryItemsFetcher({
      centerId: data.id,
      page: allFoodPage,
      pageSize: allFoodPageSize,
      isFood: true,
      isAssigned: false,
    })

  const { data: assignedNonFoodData, isLoading: isLoadingAssignedNonFood } =
    useListPaginatedCenterInventoryItemsFetcher({
      centerId: data.id,
      page: assignedNonFoodPage,
      pageSize: assignedNonFoodPageSize,
      isFood: false,
      isAssigned: true,
    })

  const { data: allNonFoodData, isLoading: isLoadingAllNonFood } =
    useListPaginatedCenterInventoryItemsFetcher({
      centerId: data.id,
      page: allNonFoodPage,
      pageSize: allNonFoodPageSize,
      isFood: false,
      isAssigned: false,
    })

  const assignedFoodItems = useMemo(() => {
    return (assignedFoodData?.centerInventoryItems || [])
      .filter((item) => item.stock && item.stock > 0)
      .map(mapToInventoryItemData)
  }, [assignedFoodData])

  const allFoodItems = useMemo(() => {
    return (allFoodData?.centerInventoryItems || []).map(mapToInventoryItemData)
  }, [allFoodData])

  const assignedNonFoodItems = useMemo(() => {
    return (assignedNonFoodData?.centerInventoryItems || [])
      .filter((item) => item.stock && item.stock > 0)
      .map(mapToInventoryItemData)
  }, [assignedNonFoodData])

  const allNonFoodItems = useMemo(() => {
    return (allNonFoodData?.centerInventoryItems || []).map(mapToInventoryItemData)
  }, [allNonFoodData])

  const foodColumns = getCenterInventoryColumns()
  const nonFoodColumns = getCenterNonFoodInventoryColumns()

  if (loading) {
    return (
      <Card className="gap-5 p-5">
        <div className="flex h-40 items-center justify-center">
          <Loader2 className="size-6 animate-spin text-gray-500" />
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <Accordion type="multiple" className="w-full space-y-6">
        <AccordionItem value="center-inventory" className="rounded-md border">
          <AccordionTrigger className="px-5 py-4 hover:no-underline">
            <div className="flex w-full items-center justify-between pr-4">
              <H2 className="text-base font-semibold">Inventario Alimento del centro</H2>
              <ExportToExcelButton
                entity={ExportableEntity.CENTER_INVENTORY}
                filters={{
                  centerId: data.id,
                  isFood: true,
                  isAssigned: true,
                }}
              />
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 px-5 pb-4">
              <DataTable
                columns={foodColumns}
                data={assignedFoodItems}
                page={assignedFoodPage}
                pageSize={assignedFoodPageSize}
                total={assignedFoodData?.pagination.totalCount || 0}
                loading={isLoadingAssignedFood}
                hidePagination
              />
              {assignedFoodData && assignedFoodData.pagination.totalCount > 0 && (
                <ControlledPagination
                  currentPage={assignedFoodPage}
                  totalCount={assignedFoodData.pagination.totalCount}
                  pageSize={assignedFoodPageSize}
                  setPage={setAssignedFoodPage}
                  setPageSize={setAssignedFoodPageSize}
                  showPageSizeSelector={true}
                />
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="preassigned-inventory" className="mt-8 rounded-md border !border-b">
          <AccordionTrigger className="px-5 py-4 hover:no-underline">
            <div className="flex w-full items-center justify-between pr-4">
              <H2 className="text-base font-semibold">Inventario Alimento preasignado del centro</H2>
              <ExportToExcelButton
                entity={ExportableEntity.CENTER_INVENTORY}
                filters={{
                  centerId: data.id,
                  isFood: true,
                }}
              />
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 px-5 pb-4">
              <div className="flex items-center justify-between rounded-md border border-blue-200 bg-blue-50 p-3">
                <div className="flex items-center gap-2">
                  <Info className="size-4 text-blue-600" />
                  <span className="text-sm text-black">
                    Este stock contempla ofertadas y/o aceptadas
                  </span>
                </div>
              </div>
              
              <DataTable
                columns={foodColumns}
                data={allFoodItems}
                page={allFoodPage}
                pageSize={allFoodPageSize}
                total={allFoodData?.pagination.totalCount || 0}
                loading={isLoadingAllFood}
                hidePagination
              />
              {allFoodData && allFoodData.pagination.totalCount > 0 && (
                <ControlledPagination
                  currentPage={allFoodPage}
                  totalCount={allFoodData.pagination.totalCount}
                  pageSize={allFoodPageSize}
                  setPage={setAllFoodPage}
                  setPageSize={setAllFoodPageSize}
                  showPageSizeSelector={true}
                />
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="non-food-inventory" className="mt-8 rounded-md border">
          <AccordionTrigger className="px-5 py-4 hover:no-underline">
            <div className="flex w-full items-center justify-between pr-4">
              <H2 className="text-base font-semibold">Inventario No Alimento del centro</H2>
              <ExportToExcelButton
                entity={ExportableEntity.CENTER_INVENTORY}
                filters={{
                  centerId: data.id,
                  isFood: false,
                  isAssigned: true,
                }}
              />
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 px-5 pb-4">
              <DataTable
                columns={nonFoodColumns}
                data={assignedNonFoodItems}
                page={assignedNonFoodPage}
                pageSize={assignedNonFoodPageSize}
                total={assignedNonFoodData?.pagination.totalCount || 0}
                loading={isLoadingAssignedNonFood}
                hidePagination
              />
              {assignedNonFoodData && assignedNonFoodData.pagination.totalCount > 0 && (
                <ControlledPagination
                  currentPage={assignedNonFoodPage}
                  totalCount={assignedNonFoodData.pagination.totalCount}
                  pageSize={assignedNonFoodPageSize}
                  setPage={setAssignedNonFoodPage}
                  setPageSize={setAssignedNonFoodPageSize}
                  showPageSizeSelector={true}
                />
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="preassigned-non-food-inventory" className="mt-8 rounded-md border !border-b">
          <AccordionTrigger className="px-5 py-4 hover:no-underline">
            <div className="flex w-full items-center justify-between pr-4">
              <H2 className="text-base font-semibold">Inventario No Alimento preasignado del centro</H2>
              <ExportToExcelButton
                entity={ExportableEntity.CENTER_INVENTORY}
                filters={{
                  centerId: data.id,
                  isFood: false
                }}
              />
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4 px-5 pb-4">
              <div className="flex items-center justify-between rounded-md border border-blue-200 bg-blue-50 p-3">
                <div className="flex items-center gap-2">
                  <Info className="size-4 text-blue-600" />
                  <span className="text-sm text-black">
                    Este stock contempla ofertadas y/o aceptadas
                  </span>
                </div>
              </div>
              
              <DataTable
                columns={nonFoodColumns}
                data={allNonFoodItems}
                page={allNonFoodPage}
                pageSize={allNonFoodPageSize}
                total={allNonFoodData?.pagination.totalCount || 0}
                loading={isLoadingAllNonFood}
                hidePagination
              />
              {allNonFoodData && allNonFoodData.pagination.totalCount > 0 && (
                <ControlledPagination
                  currentPage={allNonFoodPage}
                  totalCount={allNonFoodData.pagination.totalCount}
                  pageSize={allNonFoodPageSize}
                  setPage={setAllNonFoodPage}
                  setPageSize={setAllNonFoodPageSize}
                  showPageSizeSelector={true}
                />
              )}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}