import { DonationBoxStatus } from 'domain-clean/enums'
import { EllipsisVertical, Pencil, Trash2 } from 'lucide-react'
import { donationBoxStatusTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type DonationBoxColumns = {
  id: string
  internalBoxNumber: number
  status: DonationBoxStatus
  createdAt: string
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

export const getDonationBoxColumns = (
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<DonationBoxColumns>[] => [
  {
    id: 'internalBoxNumber',
    accessorKey: 'internalBoxNumber',
    header: 'N° Caja',
    size: 120,
    cell: ({ getValue }) => {
      const internalBoxNumber = getValue<number>()

      return <div className="text-sm font-medium">{internalBoxNumber}</div>
    },
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Fecha de creación',
    size: 120,
    cell: ({ getValue }) => {
      const createdAt = getValue<string>()

      return <div className="text-sm font-medium">{createdAt}</div>
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const status = getValue<DonationBoxStatus>()

      return <div className="text-sm font-medium">{donationBoxStatusTranslation[status]}</div>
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
