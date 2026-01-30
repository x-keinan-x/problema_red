import { EllipsisVertical, Pencil } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type RecursiveModelDetailColumns = {
  id: string
  displayId: number
  distance: number
  notify: boolean
}

const getMenuData = (id: string, editButtonHandler?: (id: string) => void): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [{ label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) }],
  },
]

export const getRecursiveModelDetailColumns = (
  editButtonHandler?: (id: string) => void,
): DataTableColumnDef<RecursiveModelDetailColumns>[] => [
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
    id: 'distance',
    accessorKey: 'distance',
    header: 'Distancia Km',
    size: 200,
    cell: ({ getValue }) => {
      const distance = getValue<number>()

      return <div title={String(distance)}>{String(distance)}</div>
    },
  },
  {
    id: 'notify',
    accessorKey: 'notify',
    header: 'Notificar Red',
    size: 200,
    cell: ({ row, getValue }) => {
      const notify = getValue<boolean>()
      const recursiveModelDetail = row.original

      return <div title={`${recursiveModelDetail.id}-notify`}>{notify ? 'Sí' : 'No'}</div>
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
      const recursiveModelDetail = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar data={getMenuData(recursiveModelDetail.id, editButtonHandler)} />
        </div>
      )
    },
  },
]
