import { DataTableColumnDef } from 'ui'

export type InventoryAdjustmentColumns = {
  id: string
  displayId: number
  quantity: number
  reason: string
}

export const getInventoryAdjustmentColumns =
  (): DataTableColumnDef<InventoryAdjustmentColumns>[] => [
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
      id: 'quantity',
      accessorKey: 'quantity',
      header: 'Cantidad',
      size: 120,
      cell: ({ getValue }) => {
        const quantity = getValue<number>()

        return <div className="text-sm font-medium">{quantity}</div>
      },
    },
    {
      id: 'reason',
      accessorKey: 'reason',
      header: 'Motivo',
      size: 120,
      cell: ({ getValue }) => {
        const reason = getValue<number>()

        return <div className="text-sm font-medium">{reason}</div>
      },
    },
  ]
