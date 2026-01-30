import { OfferorStatus } from 'domain-clean/enums'
import { Clock, EllipsisVertical, Home, MessageSquare, Pencil, Phone, Users, X } from 'lucide-react'
import { offerorStatusTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'
import { cn } from 'ui/lib/utils'

export type OfferorColumns = {
  id: string
  displayId: number
  rut: string
  name: string
  address: string
  legalRepresentativeName: string
  legalRepresentativeRut: string
  status: OfferorStatus
  numberOfStores?: number
}

const getMenuData = (
  id: string,
  editButtonHandler?: (id: string) => void,
  storesButtonHandler?: (id: string) => void,
  contactsButtonHandler?: (id: string) => void,
  usersButtonHandler?: (id: string) => void,
  historyButtonHandler?: (id: string) => void,
  interactionsButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Locales', icon: Home, onClick: () => storesButtonHandler?.(id) },
      { label: 'Contactos', icon: Phone, onClick: () => contactsButtonHandler?.(id) },
      { label: 'Usuarios', icon: Users, onClick: () => usersButtonHandler?.(id) },
      {
        label: 'Interacciones',
        icon: MessageSquare,
        onClick: () => interactionsButtonHandler?.(id),
      },
      { label: 'Histórico', icon: Clock, onClick: () => historyButtonHandler?.(id) },
      { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) },
      {
        label: 'Eliminar',
        icon: X,
        onClick: () => deleteButtonHandler?.(id),
      },
    ],
  },
]

export const getOfferorColumns = (
  editButtonHandler?: (id: string) => void,
  storesButtonHandler?: (id: string) => void,
  contactsButtonHandler?: (id: string) => void,
  usersButtonHandler?: (id: string) => void,
  historyButtonHandler?: (id: string) => void,
  interactionsButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<OfferorColumns>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'Nº',
    size: 100,
    meta: { sortBy: 'displayId' },
  },
  {
    id: 'rut',
    accessorKey: 'rut',
    header: 'RUT',
    size: 140,
    meta: { sortBy: 'rut' },
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
    size: 200,
  },
  {
    id: 'address',
    accessorKey: 'address',
    header: 'Dirección',
    size: 100,
  },
  {
    id: 'numberOfStores',
    accessorKey: 'numberOfStores',
    header: 'Locales',
    size: 80,
  },
  {
    id: 'legalRepresentativeName',
    accessorKey: 'legalRepresentativeName',
    header: 'Rep. Legal',
    size: 100,
    meta: {
      sortBy: 'legalRepresentativeName',
    },
  },
  {
    id: 'legalRepresentativeRut',
    accessorKey: 'legalRepresentativeRut',
    header: 'Rut Rep. Legal',
    size: 140,
    meta: {
      sortBy: 'legalRepresentativeRut',
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const state = getValue<OfferorStatus>()

      return (
        <span
          className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs', {
            'bg-emerald-100 text-emerald-700': OfferorStatus.ACTIVE === state,
            'bg-zinc-100 text-zinc-700': OfferorStatus.PENDING_APPROVAL === state,
            'bg-red-100 text-red-700': OfferorStatus.INACTIVE === state,
          })}
        >
          {offerorStatusTranslation[state]}
        </span>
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
      const id = row.original.id

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar
            data={getMenuData(
              id,
              editButtonHandler,
              storesButtonHandler,
              contactsButtonHandler,
              usersButtonHandler,
              historyButtonHandler,
              interactionsButtonHandler,
              deleteButtonHandler,
            )}
          />
        </div>
      )
    },
  },
]
