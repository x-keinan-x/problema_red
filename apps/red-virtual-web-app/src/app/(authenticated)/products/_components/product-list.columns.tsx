import { format, parseISO } from 'date-fns'
import { Priority, UnitOfMeasure } from 'domain-clean/enums'
import { EllipsisVertical, Pencil, Info, Clock, Trash2 } from 'lucide-react'
import { priorityTranslation, unitOfMeasureTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type ProductColumns = {
  id: string
  name: string
  familyName: string
  rationsPerThousand: number
  dailyLimit: number | null
  unitOfMeasure: UnitOfMeasure
  priority: Priority
  mealTypesCount: number
  skusCount: number
  recoveryRate: number | null
  updatedAt: string
  updatedBy?: string | null
}

const getMenuData = (
  id: string,
  editButtonHandler?: (id: string) => void,
  mealTypesButtonHandler?: (id: string) => void,
  infoButtonHandler?: (id: string) => void,
  historyButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) },
      { label: 'Eliminar', icon: Trash2, onClick: () => deleteButtonHandler?.(id) },
      { label: 'Información', icon: Info, onClick: () => infoButtonHandler?.(id) },
      { label: 'Histórico', icon: Clock, onClick: () => historyButtonHandler?.(id) },
    ],
  },
]

export const getProductColumns = (
  editButtonHandler?: (id: string) => void,
  mealTypesButtonHandler?: (id: string) => void,
  infoButtonHandler?: (id: string) => void,
  historyButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<ProductColumns>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
    size: 250,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[250px] truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'familyName',
    accessorKey: 'familyName',
    header: 'Familia',
    size: 180,
    cell: ({ getValue }) => {
      const familyName = getValue<string>()

      return (
        <div className="w-[180px] truncate" title={familyName}>
          {familyName}
        </div>
      )
    },
  },
  {
    id: 'rationsPerThousand',
    accessorKey: 'rationsPerThousand',
    header: 'Porciones por mil',
    size: 120,
    cell: ({ getValue }) => {
      const rations = getValue<number>()

      return <div className="w-[120px] text-sm">{rations}</div>
    },
  },
  {
    id: 'dailyLimit',
    accessorKey: 'dailyLimit',
    header: 'Límite diario',
    size: 110,
    cell: ({ getValue }) => {
      const limit = getValue<number | null>()

      return <div className="w-[110px] text-sm">{limit ?? '-'}</div>
    },
  },
  {
    id: 'unitOfMeasure',
    accessorKey: 'unitOfMeasure',
    header: 'Unidad',
    size: 110,
    cell: ({ getValue }) => {
      const unit = getValue<UnitOfMeasure>()

      return <div className="w-[110px] text-sm">{unitOfMeasureTranslation[unit]}</div>
    },
  },
  {
    id: 'priority',
    accessorKey: 'priority',
    header: 'Prioridad',
    size: 120,
    cell: ({ getValue }) => {
      const priority = getValue<Priority>()

      return <div className="w-[120px] text-sm">{priorityTranslation[priority]}</div>
    },
  },
  {
    id: 'skusCount',
    accessorKey: 'skusCount',
    header: 'N° SKUs',
    size: 120,
    cell: ({ getValue }) => {
      const count = getValue<number>()

      return (
        <div className="w-[120px]">
          <button
            className="cursor-pointer text-blue-600 hover:text-blue-800 hover:underline"
            onClick={() => {
              // TODO: Implementar funcionalidad de SKUs
            }}
          >
            {count}
          </button>
        </div>
      )
    },
  },
  {
    id: 'mealTypesCount',
    accessorKey: 'mealTypesCount',
    header: 'Tipos Comida',
    size: 120,
    cell: ({ getValue, row }) => {
      const count = getValue<number>()
      const product = row.original

      return (
        <div className="w-[120px]">
          <button
            className="cursor-pointer text-blue-600 hover:text-blue-800 hover:underline"
            onClick={() => mealTypesButtonHandler?.(product.id)}
          >
            {count}
          </button>
        </div>
      )
    },
  },
  {
    id: 'recoveryRate',
    accessorKey: 'recoveryRate',
    header: 'Valor',
    size: 100,
    cell: ({ getValue }) => {
      const rate = getValue<number | null>()

      const formattedRate = rate != null ? `$${rate}` : '-'

      return <div className="w-[100px] text-sm">{formattedRate}</div>
    },
  },
  {
    id: 'lastEdition',
    accessorKey: 'updatedAt',
    header: 'Última Edición',
    size: 120,
    cell: ({ row }) => {
      const product = row.original
      const updatedAt = product.updatedAt ? parseISO(product.updatedAt) : undefined
      const formattedDate = updatedAt ? format(updatedAt, 'dd-MM-yyyy') : '-'
      const user = product.updatedBy ?? 'Sistema'

      return (
        <div className="w-[120px] text-sm">
          <div>{formattedDate}</div>
          <div className="text-gray-500">{user}</div>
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
      const product = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar
            data={getMenuData(
              product.id,
              editButtonHandler,
              mealTypesButtonHandler,
              infoButtonHandler,
              historyButtonHandler,
              deleteButtonHandler,
            )}
          />
        </div>
      )
    },
  },
]
