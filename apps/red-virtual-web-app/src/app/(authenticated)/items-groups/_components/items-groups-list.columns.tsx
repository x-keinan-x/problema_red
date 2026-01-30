import { FamilyType, ItemsGroupStatus } from 'domain-clean/enums'
import { EllipsisVertical, Trash2, Eye, Pencil } from 'lucide-react'
import { familyTypeTranslation, itemsGroupStatusTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type ItemsGroupColumns = {
  id: string
  type: FamilyType
  displayId: string
  name: string
  createdAt: string
  status: ItemsGroupStatus
}

const getMenuData = (
  id: string,
  detailsButtonHandler?: (id: string) => void,
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => {
  const items = [
    { label: 'Ver detalle', icon: Eye, onClick: () => detailsButtonHandler?.(id) },
    { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) },
    { label: 'Eliminar', icon: Trash2, onClick: () => deleteButtonHandler?.(id) },
  ]

  return [
    {
      id: `row-actions-${id}`,
      icon: EllipsisVertical,
      items,
    },
  ]
}

export const getItemsGroupColumns = (
  detailsButtonHandler?: (id: string) => void,
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<ItemsGroupColumns>[] => [
  {
    id: 'type',
    accessorKey: 'type',
    header: 'Tipo',
    size: 120,
    cell: ({ getValue }) => {
      const type = getValue<FamilyType>()

      return <div className="text-sm font-medium">{familyTypeTranslation[type]}</div>
    },
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Pallets',
    size: 120,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return <div className="text-sm font-medium">{name}</div>
    },
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Fecha Registro',
    size: 120,
    cell: ({ getValue }) => {
      const createdAt = getValue<number>()

      return <div className="text-sm font-medium">{createdAt}</div>
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const status = getValue<ItemsGroupStatus>()

      return <div className="text-sm font-medium">{itemsGroupStatusTranslation[status]}</div>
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
          <Menubar data={getMenuData(group.id, detailsButtonHandler, editButtonHandler, deleteButtonHandler)} />
        </div>
      )
    },
  },
]
