import { formatDateToDDMMYYYY } from 'dates'
import { Plus, X } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type WarehouseInventoryItemSelectionColumns = {
  id: string
  skuGloss: string
  productName: string
  dueDate: string | null
  availableQuantity: number
  guideNumber: string
}

export const getWarehouseInventoryItemsSelectionColumns = (
  selectedItems: string[],
  onSelectItem: (itemId: string, checked: boolean) => void,
): DataTableColumnDef<WarehouseInventoryItemSelectionColumns>[] => [
  {
    id: 'skuGloss',
    accessorKey: 'skuGloss',
    header: 'Glosa SKU',
    size: 250,
    cell: ({ getValue }) => {
      const gloss = getValue<string>()

      return (
        <div className="w-[250px] truncate" title={gloss}>
          {gloss}
        </div>
      )
    },
  },
  {
    id: 'productName',
    accessorKey: 'productName',
    header: 'Producto',
    size: 200,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'dueDate',
    accessorKey: 'dueDate',
    header: 'Fecha Vencimiento',
    size: 150,
    cell: ({ getValue }) => {
      const date = getValue<string | null>()

      return <div>{date ? formatDateToDDMMYYYY(date) : '-'}</div>
    },
  },
  {
    id: 'availableQuantity',
    accessorKey: 'availableQuantity',
    header: 'Cantidad Disponible',
    size: 150,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return <div>{quantity ?? 0}</div>
    },
  },
  {
    id: 'actions',
    header: '',
    size: 80,
    enableSorting: false,
    cell: ({ row }) => {
      const item = row.original
      const isSelected = selectedItems.includes(item.id)

      return (
        <Button
          variant="ghost"
          size="sm"
          className="size-8 p-0"
          onClick={() => onSelectItem(item.id, true)}
          disabled={isSelected}
        >
          <Plus className="size-4" />
        </Button>
      )
    },
  },
]

export const getSelectedWarehouseInventoryItemsColumns = (
  onRemoveItem: (itemId: string) => void,
): DataTableColumnDef<WarehouseInventoryItemSelectionColumns>[] => [
  {
    id: 'skuGloss',
    accessorKey: 'skuGloss',
    header: 'Glosa SKU',
    size: 250,
    cell: ({ getValue }) => {
      const gloss = getValue<string>()

      return (
        <div className="w-[250px] truncate" title={gloss}>
          {gloss}
        </div>
      )
    },
  },
  {
    id: 'productName',
    accessorKey: 'productName',
    header: 'Producto',
    size: 200,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'dueDate',
    accessorKey: 'dueDate',
    header: 'Fecha Vencimiento',
    size: 150,
    cell: ({ getValue }) => {
      const date = getValue<string | null>()

      return <div>{date ? formatDateToDDMMYYYY(date) : '-'}</div>
    },
  },
  {
    id: 'availableQuantity',
    accessorKey: 'availableQuantity',
    header: 'Cantidad Disponible',
    size: 150,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return <div>{quantity ?? 0}</div>
    },
  },
  {
    id: 'actions',
    header: '',
    size: 80,
    enableSorting: false,
    cell: ({ row }) => {
      const item = row.original

      return (
        <Button
          variant="ghost"
          size="sm"
          className="size-8 p-0"
          onClick={() => onRemoveItem(item.id)}
        >
          <X className="size-4" />
        </Button>
      )
    },
  },
]
