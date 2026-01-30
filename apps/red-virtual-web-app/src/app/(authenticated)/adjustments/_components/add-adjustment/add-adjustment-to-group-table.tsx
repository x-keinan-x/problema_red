'use client'

import { AdjustmentType } from 'domain-clean/enums'
import { useState } from 'react'
import {
  InventoryItemsColumns,
  InventoryTableAction,
} from 'src/app/(authenticated)/inventory/_components/inventory-items-list.columns'
import InventoryItemsListTable from 'src/app/(authenticated)/inventory/_components/inventory-items.table'

import { Button, SubHeader } from 'ui'

import { CreateInventoryItemDrawer } from '../../positive/add/_components/create-inventory-item-drawer'
import { InventoryAdjustmentPreValidationColumns } from '../inventory-adjustment-pre-validation-list.columns'
import { AddItemToGroupDrawer } from './add-item-to-group-drawer'
import { AddAdjustmentItemFormSchema } from './forms/add-adjustment-item-form-schema'
import { PreValidationAdjustmentList } from './pre-validation-adjustment-list'

interface AddAdjustmentToGroupTableProps {
  data: InventoryItemsColumns[]
  pagination: {
    currentPage: number
    totalCount: number
    pageSize: number
  }
  isNegativeAdjustment?: boolean
}

export function AddAdjustmentToGroupTable({
  data,
  pagination,
  isNegativeAdjustment = true,
}: AddAdjustmentToGroupTableProps) {
  const [showCreateInventoryItemDrawer, setShowCreateInventoryItemDrawer] = useState(false)
  const [showCreateEntryDispatchGuideItemDrawer, setShowCreateEntryDispatchGuideItemDrawer] =
    useState(false)
  const [inventoryItemRow, setInventoryItemRow] = useState<InventoryItemsColumns>()
  const [preValidationRows, setPreValidationRows] = useState<
    InventoryAdjustmentPreValidationColumns[]
  >([])

  const handleShowDepleteItemDrawer = (inventoryItem: InventoryItemsColumns) => {
    setShowCreateInventoryItemDrawer(true)
    setInventoryItemRow(inventoryItem)
  }

  const handleSetPreValidationRows = (depleteInfo: AddAdjustmentItemFormSchema) => {
    const preValidationRowData = {
      warehouseInventoryItemId: inventoryItemRow?.id ?? '',
      adjustmentType: isNegativeAdjustment ? AdjustmentType.NEGATIVE : AdjustmentType.POSITIVE,
      inventoryAdjustmentReasonId: depleteInfo.reasonId ?? '',
      guideNumber: inventoryItemRow?.guideNumber ?? '-',
      reason: depleteInfo.reasonLabel ?? '-',
      skuGloss: inventoryItemRow?.skuGloss ?? '-',
      quantity: depleteInfo.quantity,
      packagingLabel: inventoryItemRow?.packagingLabel ?? '-',
      dueDate: inventoryItemRow?.dueDate ?? 'Sin fecha registrada',
      observation: depleteInfo.observation ?? '-',
    }
    setPreValidationRows((prev) => [...prev, preValidationRowData])
  }

  return (
    <div className="flex flex-col gap-3 px-8 py-6">
      <div className="flex flex-row justify-between gap-3">
        <SubHeader
          title="Inventario disponible"
          onBack={isNegativeAdjustment ? '/adjustments/negative' : '/adjustments/positive'}
        />
        <Button variant="primary" onClick={() => setShowCreateEntryDispatchGuideItemDrawer(true)}>
          Agregar ítem a inventario
        </Button>
      </div>
      <InventoryItemsListTable
        data={data}
        pagination={pagination}
        actionButtonHandler={handleShowDepleteItemDrawer}
        actionType={
          isNegativeAdjustment
            ? InventoryTableAction.NEGATIVE_ADJUSTMENT
            : InventoryTableAction.POSITIVE_ADJUSTMENT
        }
        addSubheader={false}
        addStats={false}
      />
      {preValidationRows.length > 0 && (
        <PreValidationAdjustmentList
          title={
            isNegativeAdjustment
              ? 'Listado de mermados por ítem de inventario'
              : 'Listado de ajustes positivos por ítem de inventario'
          }
          setPreValidationRows={setPreValidationRows}
          preValidationRows={preValidationRows}
          isNegativeAdjustment={isNegativeAdjustment}
        />
      )}
      <AddItemToGroupDrawer
        title={isNegativeAdjustment ? 'Mermar' : 'Añadir ajuste positivo'}
        open={showCreateInventoryItemDrawer}
        onOpenChange={setShowCreateInventoryItemDrawer}
        handleSetPreValidationRows={handleSetPreValidationRows}
        isNegativeAdjustment={isNegativeAdjustment}
      />

      {!isNegativeAdjustment && (
        <CreateInventoryItemDrawer
          title={'Agregar ítem al inventario'}
          open={showCreateEntryDispatchGuideItemDrawer}
          onOpenChange={setShowCreateEntryDispatchGuideItemDrawer}
        />
      )}
    </div>
  )
}
