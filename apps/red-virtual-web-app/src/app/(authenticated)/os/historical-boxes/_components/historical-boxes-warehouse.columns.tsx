import { Eye, EllipsisVertical } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type HistoricalBoxesWarehouseColumns = {
  id: string
  pickupDate: string
  centerName: string
}

const getMenuData = (
  id: string,
  viewDetailsHandler?: (id: string) => void,
  viewGuidesHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Ver detalles', icon: Eye, onClick: () => viewDetailsHandler?.(id) },
      { label: 'Ver Guías', icon: Eye, onClick: () => viewGuidesHandler?.(id) },
    ],
  },
]

export const getHistoricalBoxesWarehouseColumns = (
  viewDetailsHandler?: (id: string) => void,
  viewGuidesHandler?: (id: string) => void,
): DataTableColumnDef<HistoricalBoxesWarehouseColumns>[] => [
  {
    id: 'pickupDate',
    accessorKey: 'pickupDate',
    header: 'Fecha retiro',
    size: 322,
    cell: ({ getValue }) => {
      const date = getValue<string>()

      return (
        <div className="w-[322px]" title={date}>
          {date}
        </div>
      )
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    size: 449,
    cell: ({ getValue }) => {
      const centerName = getValue<string>()

      return (
        <div className="w-[449px]" title={centerName}>
          {centerName}
        </div>
      )
    },
  },
  {
    id: 'actions',
    accessorKey: 'actions',
    header: '',
    size: 48,
    enableSorting: false,
    enableHiding: false,
    meta: { sticky: 'right', stickyOffset: 0 },
    cell: ({ row }) => {
      const id = row.original.id

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar data={getMenuData(id, viewDetailsHandler, viewGuidesHandler)} />
        </div>
      )
    },
  },
]

