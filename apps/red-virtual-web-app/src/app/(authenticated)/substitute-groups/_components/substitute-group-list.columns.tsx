import { format, parseISO } from 'date-fns'
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type SubstituteGroupColumns = {
  id: string
  groupNumber: number
  name: string
  productsCount: number
  updatedAt: string
}

const getMenuData = (
  id: string,
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) },
      { label: 'Eliminar', icon: Trash2, onClick: () => deleteButtonHandler?.(id) },
    ],
  },
]

export const getSubstituteGroupColumns = (
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
  productsButtonHandler?: (id: string) => void,
): DataTableColumnDef<SubstituteGroupColumns>[] => [
  {
    id: 'groupNumber',
    accessorKey: 'groupNumber',
    header: 'Código',
    size: 120,
    cell: ({ getValue }) => {
      const groupNumber = getValue<number>()

      return (
        <div className="w-[120px] text-sm font-medium">
          {groupNumber}
        </div>
      )
    },
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre Grupo',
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
    id: 'productsCount',
    accessorKey: 'productsCount',
    header: 'Cantidad de Productos',
    size: 180,
    cell: ({ row }) => {
      const count = row.getValue<number>('productsCount')

      return (
        <div className="w-[180px]">
          <button
            className="cursor-pointer text-blue-600 hover:text-blue-800 hover:underline"
            onClick={() => productsButtonHandler?.(row.original.id)}
          >
            {count}
          </button>
        </div>
      )
    },
  },
  {
    id: 'lastEdition',
    accessorKey: 'updatedAt',
    header: 'Última Edición',
    size: 120,
    cell: ({ row }) => {
      const group = row.original
      const updatedAt = group.updatedAt
        ? parseISO(group.updatedAt)
        : undefined
      const formattedDate = updatedAt ? format(updatedAt, 'dd-MM-yyyy') : '-'

      return (
        <div className="w-[120px] text-sm">
          {formattedDate}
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
      const group = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar data={getMenuData(group.id, editButtonHandler, deleteButtonHandler)} />
        </div>
      )
    },
  },
]
