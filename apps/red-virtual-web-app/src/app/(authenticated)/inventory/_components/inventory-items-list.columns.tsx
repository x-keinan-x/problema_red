import { Eye, Plus, ScissorsLineDashed } from 'lucide-react'

import { Badge, Button, DataTableColumnDef } from 'ui'

export enum InventoryTableAction {
  VIEW,
  NEGATIVE_ADJUSTMENT,
  POSITIVE_ADJUSTMENT,
}

export type InventoryItemsColumns = {
  id: string
  guideNumber: string
  packagingLabel: string
  productName: string
  skuGloss: string
  internalSkuCode: string
  offerorName: string
  dueDate: string
  divisible: number
  pallet: string
  weight: number
  isExpired: boolean
  quantity: number
  assignedQuantity: number
  reservedQuantity: number
  availableQuantity: number
}

export const getInventoryItemsColumns = (
  actionButtonHandler?: (inventoryItem: InventoryItemsColumns) => void,
  actionType?: InventoryTableAction,
): DataTableColumnDef<InventoryItemsColumns>[] => [
  {
    id: 'productName',
    accessorKey: 'productName',
    header: 'Tipo Producto',
    size: 180,
    cell: ({ getValue }) => {
      const productName = getValue<string>()

      return (
        <div className="w-[200px]" title={productName}>
          {productName}
        </div>
      )
    },
  },
  {
    id: 'skuGloss',
    accessorKey: 'skuGloss',
    header: 'Producto',
    size: 180,
    cell: ({ getValue }) => {
      const skuGloss = getValue<string>()

      return <div className="w-[200px] truncate">{skuGloss}</div>
    },
  },
  {
    id: 'guideNumber',
    accessorKey: 'guideNumber',
    header: 'Nº Guía',
    size: 180,
    cell: ({ getValue }) => {
      const guideNumber = getValue<string>()

      return <div className="truncate">{guideNumber}</div>
    },
  },
  {
    id: 'packagingLabel',
    accessorKey: 'packagingLabel',
    header: 'Embalaje',
    size: 180,
    cell: ({ getValue }) => {
      const packagingLabel = getValue<string>()

      return <div className="w-[140px] truncate">{packagingLabel}</div>
    },
  },
  {
    id: 'internalSkuCode',
    accessorKey: 'internalSkuCode',
    header: 'SKU',
    size: 180,
    cell: ({ getValue }) => {
      const internalSkuCode = getValue<string>()

      return <div className="w-[140px] truncate">{internalSkuCode}</div>
    },
  },
  {
    id: 'offerorName',
    accessorKey: 'offerorName',
    header: 'Oferente',
    size: 180,
    cell: ({ getValue }) => {
      const offerorName = getValue<string>()

      return <div className="w-[250px] truncate">{offerorName}</div>
    },
  },
  {
    id: 'dueDate',
    accessorKey: 'dueDate',
    header: 'Vencimiento',
    size: 180,
    cell: ({ getValue }) => {
      const dueDate = getValue<string>()

      return <div className="w-[140px] truncate">{dueDate}</div>
    },
  },
  {
    id: 'divisible',
    accessorKey: 'divisible',
    header: 'Divisible por',
    size: 180,
    cell: ({ getValue }) => {
      const divisible = getValue<number>()

      return <div className="w-[100px] truncate">{divisible}</div>
    },
  },
  {
    id: 'pallet',
    accessorKey: 'pallet',
    header: 'Pallet',
    size: 180,
    cell: ({ getValue }) => {
      const pallet = getValue<string>()

      return <div className="w-[200px] truncate">{pallet}</div>
    },
  },
  {
    id: 'weight',
    accessorKey: 'weight',
    header: 'Kilos',
    size: 180,
    cell: ({ getValue }) => {
      const weight = getValue<number>()

      return <div className="w-[80px] truncate">{weight}</div>
    },
  },
  {
    id: 'isExpired',
    accessorKey: 'isExpired',
    header: 'Vencido',
    size: 180,
    cell: ({ getValue }) => {
      const isExpired = getValue<boolean>()

      return (
        <div className="w-[80px] truncate">
          <Badge
            form="pill"
            className={`border-transparent text-primary-foreground ${isExpired ? 'bg-red-100' : 'bg-primary/50'}`}
          >
            {isExpired ? 'Si' : 'No'}
          </Badge>
        </div>
      )
    },
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cantidad',
    size: 180,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return <div className="w-[80px] truncate">{quantity}</div>
    },
  },
  {
    id: 'assignedQuantity',
    accessorKey: 'assignedQuantity',
    header: 'Asignado',
    size: 180,
    cell: ({ getValue }) => {
      const assignedQuantity = getValue<number>()

      return <div className="w-[80px] truncate">{assignedQuantity}</div>
    },
  },
  {
    id: 'reservedQuantity',
    accessorKey: 'reservedQuantity',
    header: 'Reservado',
    size: 180,
    cell: ({ getValue }) => {
      const reservedQuantity = getValue<number>()

      return <div className="w-[80px] truncate">{reservedQuantity}</div>
    },
  },
  {
    id: 'availableQuantity',
    accessorKey: 'availableQuantity',
    header: 'Disponible',
    size: 180,
    cell: ({ getValue }) => {
      const availableQuantity = getValue<number>()

      return <div className="w-[80px] truncate">{availableQuantity}</div>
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
      const inventoryItem = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => actionButtonHandler?.(inventoryItem)}
            className="size-8"
          >
            {(() => {
              switch (actionType) {
                case InventoryTableAction.VIEW:
                  return <Eye size={20} />

                case InventoryTableAction.NEGATIVE_ADJUSTMENT:
                  return <ScissorsLineDashed size={20} />

                case InventoryTableAction.POSITIVE_ADJUSTMENT:
                  return <Plus size={20} />

                default:
                  return <Eye size={20} />
              }
            })()}
          </Button>
        </div>
      )
    },
  },
]
