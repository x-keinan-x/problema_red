import { X, EllipsisVertical, Pencil } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type PackagingColumns = {
  id: string
  displayId: string
  description: string
  unitMeasure: string
  quantity: string
  divisible: string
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
      {
        label: 'Editar',
        icon: Pencil,
        onClick: () => editButtonHandler?.(id),
      },
      { label: 'Eliminar', icon: X, onClick: () => deleteButtonHandler?.(id) },
    ],
  },
]

export const getPackagingColumns = (
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<PackagingColumns>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'Código embalaje',
    size: 200,
    cell: ({ getValue }) => {
      const code = getValue<string>()

      return (
        <div className="w-[80px] truncate" title={code}>
          {code}
        </div>
      )
    },
  },
  {
    id: 'description',
    accessorKey: 'description',
    header: 'Descripción embalaje',
    size: 100,
  },
  {
    id: 'unitMeasure',
    accessorKey: 'unitMeasure',
    header: 'Unidad de medida',
    size: 200,
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cantidad de unidades',
    size: 100,
  },
  {
    id: 'divisible',
    accessorKey: 'divisible',
    header: 'Divisible por',
    size: 100,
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
          <Menubar data={getMenuData(id, editButtonHandler, deleteButtonHandler)} />
        </div>
      )
    },
  },
]
