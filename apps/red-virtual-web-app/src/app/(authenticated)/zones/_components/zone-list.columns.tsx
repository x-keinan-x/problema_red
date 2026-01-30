import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type ZoneColumns = {
  id: string
  displayId: number
  name: string
  communesCount: number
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

export const getZoneColumns = (
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
  communesButtonHandler?: (id: string) => void,
): DataTableColumnDef<ZoneColumns>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'Código Zona',
    size: 120,
    cell: ({ getValue }) => {
      const displayId = getValue<number>()

      return <div className="text-sm font-medium">{displayId}</div>
    },
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Glosa Zona',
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
    id: 'communesCount',
    accessorKey: 'communesCount',
    header: 'Comunas',
    size: 180,
    cell: ({ row }) => {
      const count = row.getValue<number>('communesCount')

      return (
        <div className="w-[180px]">
          <button
            className="cursor-pointer text-blue-600 hover:text-blue-800 hover:underline"
            onClick={() => communesButtonHandler?.(row.original.id)}
          >
            {count}
          </button>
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
      const zone = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar data={getMenuData(zone.id, editButtonHandler, deleteButtonHandler)} />
        </div>
      )
    },
  },
]
