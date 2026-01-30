import { EllipsisVertical, Pencil, Info, Trash2 } from 'lucide-react'
import { Dispatch, SetStateAction } from 'react'

import { Button, DataTableColumnDef, Menubar, MenuTriggerData, Switch } from 'ui'

export type InternalSkuColumns = {
  id: string
  internalSkuDetailId: string
  code: string
  productName: string
  gloss: string
  certificateGloss: string
  volumeWeight: string
  isActive: boolean
  packagingCount: string
  appliesCenterBasket: boolean
  appliesCollation: boolean
}

const getMenuData = (
  id: string,
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
  informationButtonHandler?: (id: string) => void,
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
      { label: 'Eliminar', icon: Trash2, onClick: () => deleteButtonHandler?.(id) },
      { label: 'Información', icon: Info, onClick: () => informationButtonHandler?.(id) },
    ],
  },
]

export const getInternalSkuColumns = (
  editButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
  informationButtonHandler?: (id: string) => void,
  packagingsButtonHandler?: (id: string) => void,
  setInternalSkuData?: Dispatch<SetStateAction<InternalSkuColumns | undefined>>,
): DataTableColumnDef<InternalSkuColumns>[] => [
  {
    id: 'code',
    accessorKey: 'code',
    header: 'Sku',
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
    id: 'productName',
    accessorKey: 'productName',
    header: 'Producto Asociado',
    size: 100,
  },
  {
    id: 'gloss',
    accessorKey: 'gloss',
    header: 'Glosa',
    size: 200,
    cell: ({ getValue }) => {
      const gloss = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={gloss}>
          {gloss}
        </div>
      )
    },
  },
  {
    id: 'certificateGloss',
    accessorKey: 'certificateGloss',
    header: 'Glosa Certificado',
    size: 100,
  },
  {
    id: 'volumeWeight',
    accessorKey: 'volumeWeight',
    header: 'Peso Volumen',
    size: 100,
  },
  {
    id: 'isActive',
    accessorKey: 'isActive',
    header: 'Activo',
    size: 200,
    cell: ({ getValue }) => {
      const isActive = getValue<boolean>()

      return (
        <div className="w-[80px] truncate">
          <Switch checked={isActive} />
        </div>
      )
    },
  },
  {
    id: 'packagingCount',
    accessorKey: 'packagingCount',
    header: 'Embalaje',
    size: 200,
    cell: ({ getValue, row }) => {
      const packagingCount = getValue<string>()
      const internalSkuDetailId = row.original.internalSkuDetailId

      return (
        <Button
          variant="link"
          className="text-blue-700"
          onClick={() => {
            packagingsButtonHandler?.(internalSkuDetailId)
            setInternalSkuData?.(row.original)
          }}
        >
          {packagingCount}
        </Button>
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
            data={getMenuData(id, editButtonHandler, deleteButtonHandler, informationButtonHandler)}
          />
        </div>
      )
    },
  },
]
