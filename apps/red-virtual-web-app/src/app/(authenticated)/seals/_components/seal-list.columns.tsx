import { EllipsisVertical, Pencil, X } from 'lucide-react'

import { DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type SealColumns = {
  id: string
  displayId: number
  gloss: string
  sealToInternalSkuCount: number
}

const getMenuData = (
  id: string,
  gloss: string,
  editButtonHandler?: (id: string, gloss: string) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id, gloss) },
      { label: 'Eliminar', icon: X, onClick: () => deleteButtonHandler?.(id) },
    ],
  },
]

export const getSealColumns = (
  editButtonHandler?: (id: string, gloss: string) => void,
  deleteButtonHandler?: (id: string) => void,
): DataTableColumnDef<SealColumns>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'Código',
    size: 250,
    cell: ({ getValue }) => {
      const displayId = getValue<string>()

      return (
        <div className="w-[250px] truncate" title={displayId}>
          {displayId}
        </div>
      )
    },
  },
  {
    id: 'gloss',
    accessorKey: 'gloss',
    header: 'Glosa',
    size: 180,
    cell: ({ getValue }) => {
      const gloss = getValue<string>()

      return (
        <div className="w-[400px] truncate" title={gloss}>
          {gloss}
        </div>
      )
    },
  },
  {
    id: 'sealToInternalSkuCount',
    accessorKey: 'sealToInternalSkuCount',
    header: 'SKUs',
    size: 180,
    cell: ({ getValue }) => {
      const sealToInternalSkuCount = getValue<string>()

      return (
        <div className="w-[400px] truncate" title={sealToInternalSkuCount}>
          {sealToInternalSkuCount}
        </div>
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
      const seal = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Menubar
            data={getMenuData(seal.id, seal.gloss, editButtonHandler, deleteButtonHandler)}
          />
        </div>
      )
    },
  },
]
