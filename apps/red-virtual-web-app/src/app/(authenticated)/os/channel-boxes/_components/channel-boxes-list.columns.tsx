import { Eye } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type ChannelBoxesColumns = {
  id: string
  type: string
  channel: string
  centerName: string
  calculatedFor: string
  pickupDate: string
}

export const getChannelBoxesColumns = (
  viewButtonHandler?: (id: string) => void,
): DataTableColumnDef<ChannelBoxesColumns>[] => [
  {
    id: 'type',
    accessorKey: 'type',
    header: 'Tipo',
    size: 145,
    cell: ({ getValue }) => {
      const type = getValue<string>()

      return (
        <div className="w-[145px]" title={type}>
          {type}
        </div>
      )
    },
  },
  {
    id: 'channel',
    accessorKey: 'channel',
    header: 'Canal',
    size: 184,
    cell: ({ getValue }) => {
      const channel = getValue<string>()

      return (
        <div className="w-[184px]" title={channel}>
          {channel}
        </div>
      )
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    size: 155,
    cell: ({ getValue }) => {
      const centerName = getValue<string>()

      return (
        <div className="w-[155px]" title={centerName}>
          {centerName}
        </div>
      )
    },
  },
  {
    id: 'calculatedFor',
    accessorKey: 'calculatedFor',
    header: 'Calculado para',
    size: 169,
    cell: ({ getValue }) => {
      const calculatedFor = getValue<string>()

      return (
        <div className="w-[169px]" title={calculatedFor}>
          {calculatedFor}
        </div>
      )
    },
  },
  {
    id: 'pickupDate',
    accessorKey: 'pickupDate',
    header: 'Fecha retiro',
    size: 169,
    cell: ({ getValue }) => {
      const date = getValue<string>()

      return (
        <div className="w-[169px]" title={date}>
          {date}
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
            onClick={() => viewButtonHandler?.(id)}
            className="size-8 p-0"
          >
            <Eye size={20} />
          </Button>
        </div>
      )
    },
  },
]
