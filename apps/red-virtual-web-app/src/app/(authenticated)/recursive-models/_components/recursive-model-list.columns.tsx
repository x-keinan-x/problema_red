import { Priority } from 'domain-clean/enums'
import { EllipsisVertical, Pencil } from 'lucide-react'

import { Switch, DataTableColumnDef, Menubar, MenuTriggerData, Button } from 'ui'

import { formatPriorities } from '../_utils/format-priorities'

export type RecursiveModelColumns = {
  id: string
  displayId: number
  name: string
  isActive: boolean
  isDefault: boolean
  priorities: Priority[]
  detailsCount?: number
}

const getMenuData = (id: string, editButtonHandler?: (id: string) => void): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [{ label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) }],
  },
]

export const getRecursiveModelColumns = (
  editButtonHandler?: (id: string) => void,
  detailsButtonHandler?: (id: string) => void,
): DataTableColumnDef<RecursiveModelColumns>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'Código',
    size: 200,
    cell: ({ getValue }) => {
      const displayId = getValue<number>()

      return <div title={String(displayId)}>{String(displayId)}</div>
    },
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
    size: 200,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return <div title={name}>{name}</div>
    },
  },
  {
    id: 'isDefault',
    accessorKey: 'isDefault',
    header: 'Por defecto',
    size: 200,
    cell: ({ getValue }) => {
      const isDefault = getValue<boolean>()

      return <Switch checked={isDefault} />
    },
  },
  {
    id: 'isActive',
    accessorKey: 'isActive',
    header: 'Vigencia',
    size: 200,
    cell: ({ getValue }) => {
      const isActive = getValue<boolean>()

      return <Switch checked={isActive} />
    },
  },
  {
    id: 'detailsCount',
    accessorKey: 'detailsCount',
    header: 'Detalle',
    size: 200,
    cell: ({ row }) => {
      const recursiveModelId = row.original.id

      const detailsCount = 0

      return (
        <Button
          className="text-blue-600 hover:text-blue-800"
          variant="link"
          onClick={() => detailsButtonHandler?.(recursiveModelId)}
        >
          {detailsCount}
        </Button>
      )
    },
  },
  {
    id: 'priorities',
    accessorKey: 'priorities',
    header: 'Prioridades',
    size: 200,
    cell: ({ getValue }) => {
      const priorities = getValue<Priority[]>()

      const label = formatPriorities(priorities)

      return (
        <div title={label} className="truncate">
          {label}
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
      const recursiveModel = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar data={getMenuData(recursiveModel.id, editButtonHandler)} />
        </div>
      )
    },
  },
]
