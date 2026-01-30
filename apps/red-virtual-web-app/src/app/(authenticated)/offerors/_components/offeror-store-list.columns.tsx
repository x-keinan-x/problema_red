import { OfferorStoreStatus } from 'domain-clean/enums'
import { Home, Phone, Users, X, EllipsisVertical, Pencil } from 'lucide-react'
import { offerorStoreStatusTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type OfferorStoreColumns = {
  id: string
  offerorId: string
  name: string
  status: OfferorStoreStatus
  internalCode: string | null
  commune: string | null
  addressStreet: string | null
  addressNumber: string | null
}

const getMenuData = (
  id: string,
  contactsButtonHandler?: (id: string) => void,
  usersButtonHandler?: (id: string) => void,
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Locales', icon: Home },
      { label: 'Contactos', icon: Phone, onClick: () => contactsButtonHandler?.(id) },
      { label: 'Usuarios', icon: Users, onClick: () => usersButtonHandler?.(id) },
      { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) },
      {
        label: 'Eliminar',
        icon: X,
        onClick: () => deleteButtonHandler?.(id),
      },
    ],
  },
]

export const getOfferorStoresColumns = (
  contactsButtonHandler?: (id: string) => void,
  usersButtonHandler?: (id: string) => void,
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<OfferorStoreColumns>[] => [
  {
    id: 'internalCode',
    accessorKey: 'internalCode',
    header: 'Código',
    size: 10,
    maxSize: 10,
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
    size: 10,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'commune',
    accessorKey: 'commune',
    header: 'Comuna',
    size: 10,
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 10,
    cell: ({ getValue }) => {
      const state = getValue<OfferorStoreStatus>()

      return <span>{offerorStoreStatusTranslation[state]}</span>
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
              contactsButtonHandler,
              usersButtonHandler,
              editButtonHandler,
              deleteButtonHandler,
            )}
          />
        </div>
      )
    },
  },
]
