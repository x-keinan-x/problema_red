import { Eye } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type PendingRetrievalWarehouseColumns = {
  id: string
  type: string
  withdrawalDate: string
  withdrawalTime: string
  centerName: string
}

export const getPendingRetrievalWarehouseColumns = (
  viewDetailsHandler?: (id: string) => void,
): DataTableColumnDef<PendingRetrievalWarehouseColumns>[] => [
  {
    id: 'type',
    accessorKey: 'type',
    header: 'Tipo',
    size: 160,
    cell: ({ getValue }) => {
      const type = getValue<string>()

      return (
        <div className="w-[160px]" title={type}>
          {type}
        </div>
      )
    },
  },
  {
    id: 'withdrawalDate',
    accessorKey: 'withdrawalDate',
    header: 'Fecha de retiro',
    size: 180,
    cell: ({ getValue }) => {
      const withdrawalDate = getValue<string>()

      return (
        <div className="w-[180px]" title={withdrawalDate}>
          {withdrawalDate}
        </div>
      )
    },
  },
  {
    id: 'withdrawalTime',
    accessorKey: 'withdrawalTime',
    header: 'Horario de retiro',
    size: 160,
    cell: ({ getValue }) => {
      const withdrawalTime = getValue<string>()

      return (
        <div className="w-[160px]" title={withdrawalTime}>
          {withdrawalTime}
        </div>
      )
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    size: 200,
    cell: ({ getValue }) => {
      const centerName = getValue<string>()

      return (
        <div className="w-[200px]" title={centerName}>
          {centerName}
        </div>
      )
    },
  },
  {
    id: 'acciones',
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
          <Button
            variant="ghost"
            size="sm"
            onClick={() => viewDetailsHandler?.(id)}
            className="size-8 p-0"
          >
            <Eye size={20} />
          </Button>
        </div>
      )
    },
  },
]
