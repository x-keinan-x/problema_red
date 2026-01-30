import { Eye, EllipsisVertical } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type HistoricalBoxesDirectColumns = {
  id: string
  boxType: string
  donationRegistrationDate: string
  pickupDate: string
  centerName: string
  boxesCount: number
  storeName: string
  address: string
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

export const getHistoricalBoxesDirectColumns = (
  viewDetailsHandler?: (id: string) => void,
  viewGuidesHandler?: (id: string) => void,
): DataTableColumnDef<HistoricalBoxesDirectColumns>[] => [
  {
    id: 'boxType',
    accessorKey: 'boxType',
    header: 'Tipo caja',
    size: 135,
    cell: ({ getValue }) => {
      const boxType = getValue<string>()

      return (
        <div className="w-[135px]" title={boxType}>
          {boxType}
        </div>
      )
    },
  },
  {
    id: 'donationRegistrationDate',
    accessorKey: 'donationRegistrationDate',
    header: 'Fecha registro donación',
    size: 211,
    cell: ({ getValue }) => {
      const date = getValue<string>()

      return (
        <div className="w-[211px]" title={date}>
          {date}
        </div>
      )
    },
  },
  {
    id: 'pickupDate',
    accessorKey: 'pickupDate',
    header: 'Fecha retiro',
    size: 172,
    cell: ({ getValue }) => {
      const date = getValue<string>()

      return (
        <div className="w-[172px]" title={date}>
          {date}
        </div>
      )
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    size: 182,
    cell: ({ getValue }) => {
      const centerName = getValue<string>()

      return (
        <div className="w-[182px]" title={centerName}>
          {centerName}
        </div>
      )
    },
  },
  {
    id: 'boxesCount',
    accessorKey: 'boxesCount',
    header: 'Cajas',
    size: 139,
    cell: ({ getValue }) => {
      const count = getValue<number>()

      return (
        <div className="w-[139px]" title={count.toString()}>
          {count.toString()}
        </div>
      )
    },
  },
  {
    id: 'storeName',
    accessorKey: 'storeName',
    header: 'Local',
    size: 165,
    cell: ({ getValue }) => {
      const storeName = getValue<string>()

      return (
        <div className="w-[165px]" title={storeName}>
          {storeName}
        </div>
      )
    },
  },
  {
    id: 'address',
    accessorKey: 'address',
    header: 'Dirección',
    size: 301,
    cell: ({ getValue }) => {
      const address = getValue<string>()

      return (
        <div className="w-[301px]" title={address}>
          {address}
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

