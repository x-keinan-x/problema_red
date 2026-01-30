import { RequiresSelectionItemStatus } from 'domain-clean/enums'
import { Clock, EllipsisVertical, Eye, PackagePlus, Plus, ScissorsLineDashed } from 'lucide-react'
import { requiresSelectionItemStatusTranslation } from 'translations'

import { Button, type DataTableColumnDef, Menubar, type MenuTriggerData } from 'ui'

export type RequiresSelectionColumns = {
  id: string
  createdAt: string
  gloss: string
  expirationDate: string
  quantity: number
  selected: number
  status: RequiresSelectionItemStatus
}

const getMenuData = (
  id: string,
  detailButtonHandler?: (id: string) => void,
  selectionButtonHandler?: (id: string) => void,
  negativeAdjustButtonHandler?: (id: string) => void,
  positiveAdjustButtonHandler?: (id: string) => void,
  processingTimeButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      {
        label: 'Ver Detalle',
        icon: Eye,
        onClick: () => detailButtonHandler?.(id),
      },
      {
        label: 'Agregar ítem a inventario',
        icon: Plus,
        onClick: () => selectionButtonHandler?.(id),
      },
      {
        label: 'Mermar productos en selección',
        icon: ScissorsLineDashed,
        onClick: () => negativeAdjustButtonHandler?.(id),
      },
      {
        label: 'Agregar producto por exceso',
        icon: PackagePlus,
        onClick: () => positiveAdjustButtonHandler?.(id),
      },
      {
        label: 'Tiempos de procesamiento',
        icon: Clock,
        onClick: () => processingTimeButtonHandler?.(id),
      },
    ],
  },
]

export const getRequiresSelectionColumns = (
  detailButtonHandler?: (id: string) => void,
  selectionButtonHandler?: (id: string) => void,
  negativeAdjustButtonHandler?: (id: string) => void,
  positiveAdjustButtonHandler?: (id: string) => void,
  processingTimeButtonHandler?: (id: string) => void,
  isEditable?: boolean,
): DataTableColumnDef<RequiresSelectionColumns>[] => [
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Registrado',
    size: 200,
    cell: ({ getValue }) => {
      const createdAt = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={createdAt}>
          {createdAt}
        </div>
      )
    },
  },
  {
    id: 'gloss',
    accessorKey: 'gloss',
    header: 'Sku',
    size: 200,
    cell: ({ getValue }) => {
      const gloss = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={gloss}>
          {gloss}
        </div>
      )
    },
  },
  {
    id: 'expirationDate',
    accessorKey: 'expirationDate',
    header: 'Vencimiento',
    size: 200,
    cell: ({ getValue }) => {
      const expirationDate = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={expirationDate}>
          {expirationDate}
        </div>
      )
    },
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cantidad',
    size: 200,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return (
        <div className="w-[200px] truncate" title={String(quantity)}>
          {String(quantity)}
        </div>
      )
    },
  },
  {
    id: 'selected',
    accessorKey: 'selected',
    header: 'Seleccionado',
    size: 200,
    cell: ({ getValue }) => {
      const selected = getValue<number>()

      return (
        <div className="w-[200px] truncate" title={String(selected)}>
          {selected}
        </div>
      )
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 200,
    cell: ({ getValue }) => {
      const status = getValue<RequiresSelectionItemStatus>()

      return (
        <div className="w-[200px] truncate" title={status}>
          {requiresSelectionItemStatusTranslation[status]}
        </div>
      )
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
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          {isEditable ? (
            <Menubar
              data={getMenuData(
                id,
                detailButtonHandler,
                selectionButtonHandler,
                negativeAdjustButtonHandler,
                positiveAdjustButtonHandler,
                processingTimeButtonHandler,
              )}
            />
          ) : (
            <Button
              variant="link"
              icon={<Eye size={24} />}
              onClick={() => detailButtonHandler?.(id)}
            />
          )}
        </div>
      )
    },
  },
]
