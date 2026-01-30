import { InventoryAdjustmentStatus } from 'domain-clean/enums'
import { CircleCheck, Eye } from 'lucide-react'
import { inventoryAdjustmentStatusTranslation } from 'translations'

import { Button, DataTableColumnDef } from 'ui'

export type InventoryAdjustmentGroupColumns = {
  id: string
  displayId: number
  createdAt: string
  createdBy: string
  quantity: number
  status: InventoryAdjustmentStatus
}

export const getInventoryAdjustmentGroupColumns = (
  actionButtonHandler?: (id: string) => void,
  isValidateEnable?: boolean,
): DataTableColumnDef<InventoryAdjustmentGroupColumns>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'Código',
    size: 120,
    cell: ({ getValue }) => {
      const displayId = getValue<number>()

      return <div className="text-sm font-medium">{displayId}</div>
    },
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Fecha registro',
    size: 120,
    cell: ({ getValue }) => {
      const createdAt = getValue<string>()

      return <div className="text-sm font-medium">{createdAt}</div>
    },
  },
  {
    id: 'createdBy',
    accessorKey: 'createdBy',
    header: 'Ingresado por',
    size: 120,
    cell: ({ getValue }) => {
      const createdBy = getValue<string>()

      return <div className="text-sm font-medium">{createdBy}</div>
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const status = getValue<InventoryAdjustmentStatus>()

      return (
        <div className="text-sm font-medium">{inventoryAdjustmentStatusTranslation[status]}</div>
      )
    },
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cant. Productos',
    size: 120,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return <div className="text-sm font-medium">{quantity}</div>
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
      const id = row.original.id

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center pr-4">
          {isValidateEnable ? (
            <Button
              icon={<CircleCheck />}
              variant="link"
              onClick={() => actionButtonHandler?.(id)}
            />
          ) : (
            <Button icon={<Eye />} variant="link" onClick={() => actionButtonHandler?.(id)} />
          )}
        </div>
      )
    },
  },
]
