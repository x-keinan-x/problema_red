import { DistributionChannel } from 'domain-clean/enums'
import { EllipsisVertical, Pencil, Home, X } from 'lucide-react'
import { distributionChannelTranslation } from 'translations'

import { DataTableColumnDef, Menubar, MenuTriggerData, Switch } from 'ui'
import { cn } from 'ui/lib/utils'

export type CenterGroupColumns = {
  id: string
  name: string
  distributionChannel: DistributionChannel
  isActive: boolean
  centersCount: number
}

const getMenuData = (
  id: string,
  editButtonHandler?: (id: string) => void,
  editCentersButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [
      { label: 'Editar', icon: Pencil, onClick: () => editButtonHandler?.(id) },
      { label: 'Editar centros', icon: Home, onClick: () => editCentersButtonHandler?.(id) },
      { label: 'Eliminar', icon: X, onClick: () => deleteButtonHandler?.(id) },
    ],
  },
]

export const getCenterGroupColumns = (
  editButtonHandler?: (id: string) => void,
  editCentersButtonHandler?: (id: string) => void,
  deleteButtonHandler?: (id: string) => void,
  viewCentersHandler?: (id: string) => void,
): DataTableColumnDef<CenterGroupColumns>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
    size: 200,
    cell: ({ getValue }) => <div>{getValue<string>()}</div>,
  },
  {
    id: 'distributionChannel',
    accessorKey: 'distributionChannel',
    header: 'Canal',
    size: 150,
    cell: ({ getValue }) => {
      const channel = getValue<DistributionChannel>()

      return <span>{distributionChannelTranslation[channel]}</span>
    },
  },
  {
    id: 'isActive',
    accessorKey: 'isActive',
    header: 'Vigencia',
    size: 120,
    cell: ({ getValue }) => {
      const isActive = getValue<boolean>()
      
      return (
        <Switch 
          checked={isActive} 
          disabled 
          className={cn({ '!opacity-100': isActive })}
        />
      )
    },
  },
  {
    id: 'centersCount',
    accessorKey: 'centersCount',
    header: 'Centros',
    size: 100,
    cell: ({ getValue, row }) => {
      const count = getValue<number>()
      const id = row.original.id

      return (
        <button
          onClick={(e) => {
            e.stopPropagation()
            viewCentersHandler?.(id)
          }}
          className="text-blue-600 hover:underline"
        >
          {count}
        </button>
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
            data={getMenuData(id, editButtonHandler, editCentersButtonHandler, deleteButtonHandler)}
          />
        </div>
      )
    },
  },
]
