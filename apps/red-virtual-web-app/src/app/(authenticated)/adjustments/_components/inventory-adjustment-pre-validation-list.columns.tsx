import { AdjustmentType } from 'domain-clean/enums'
import { X } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type InventoryAdjustmentPreValidationColumns = {
  warehouseInventoryItemId: string
  adjustmentType: AdjustmentType
  inventoryAdjustmentReasonId: string
  guideNumber: string
  quantity: number
  reason: string
  skuGloss: string
  packagingLabel: string
  dueDate: string
  observation: string
}

export const getInventoryAdjustmentPreValidationColumns = (
  handleRemovePreValidationRow?: (warehouseInventoryItemId: string) => void,
): DataTableColumnDef<InventoryAdjustmentPreValidationColumns>[] => [
  {
    id: 'guideNumber',
    accessorKey: 'guideNumber',
    header: 'N° Guía',
    size: 180,
    cell: ({ getValue }) => {
      const guideNumber = getValue<string>()

      return (
        <div className="" title={guideNumber}>
          {guideNumber}
        </div>
      )
    },
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cant. ajuste',
    size: 180,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return <div className="truncate">{quantity}</div>
    },
  },
  {
    id: 'reason',
    accessorKey: 'reason',
    header: 'Motivo',
    size: 180,
    cell: ({ getValue }) => {
      const reason = getValue<string>()

      return <div className="truncate">{reason}</div>
    },
  },
  {
    id: 'skuGloss',
    accessorKey: 'skuGloss',
    header: 'Glosa Sku',
    size: 180,
    cell: ({ getValue }) => {
      const skuGloss = getValue<string>()

      return <div className="truncate">{skuGloss}</div>
    },
  },
  {
    id: 'packagingLabel',
    accessorKey: 'packagingLabel',
    header: 'Embalaje',
    size: 180,
    cell: ({ getValue }) => {
      const packagingLabel = getValue<string>()

      return <div className="truncate">{packagingLabel}</div>
    },
  },
  {
    id: 'dueDate',
    accessorKey: 'dueDate',
    header: 'Vencimiento',
    size: 180,
    cell: ({ getValue }) => {
      const dueDate = getValue<string>()

      return <div className="truncate">{dueDate}</div>
    },
  },
  {
    id: 'observation',
    accessorKey: 'observation',
    header: 'Observaciones',
    size: 180,
    cell: ({ getValue }) => {
      const observation = getValue<string>()

      return <div className="truncate">{observation}</div>
    },
  },
  {
    accessorKey: 'acciones',
    header: '',
    size: 48,
    enableSorting: false,
    enableHiding: false,
    meta: { sticky: 'right', stickyOffset: 0 },
    cell: ({ row }) => {
      const warehouseInventoryItemId = row.original.warehouseInventoryItemId

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Button
            variant="ghost"
            size="sm"
            className="size-8"
            onClick={() => handleRemovePreValidationRow?.(warehouseInventoryItemId)}
          >
            <X size={20} />
          </Button>
        </div>
      )
    },
  },
]
