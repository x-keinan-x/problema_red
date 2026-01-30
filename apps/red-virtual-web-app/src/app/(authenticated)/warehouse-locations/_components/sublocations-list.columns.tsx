import { Pencil } from 'lucide-react'

import { Button, DataTableColumnDef, Switch } from 'ui'

export type SublocationsColumns = {
  id: string
  name: string
  abbreviation: string
  isActive: boolean
  inventoryItemsCount: number
}

export const getSublocationsColumns = (
  editButtonHandler?: (id: string) => void,
  onSkuCountClick?: () => void,
): DataTableColumnDef<SublocationsColumns>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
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
    id: 'abbreviation',
    accessorKey: 'abbreviation',
    header: 'Abreviación',
    cell: ({ getValue }) => {
      const abbreviation = getValue<string>()

      return <div className="truncate">{abbreviation}</div>
    },
  },
  {
    id: 'isActive',
    accessorKey: 'isActive',
    header: 'Vigente',
    cell: ({ getValue }) => {
      const isActive = getValue<boolean>()

      return (
        <div>
          <Switch
            checked={isActive}
            disabled
            className={isActive ? 'disabled:opacity-100' : ''}
          />
        </div>
      )
    },
  },
  {
    id: 'inventoryItemsCount',
    accessorKey: 'inventoryItemsCount',
    header: 'Cantidad Skus',
    cell: ({ getValue }) => {
      const inventoryItemsCount = getValue<number>()

      return (
        <Button
          variant="link"
          className="text-sm text-blue-600"
          onClick={(e) => {
            e.stopPropagation()
            onSkuCountClick?.()
          }}
        >
          {inventoryItemsCount}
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
          <Button
            variant="ghost"
            size="sm"
            className="size-8 p-0"
            onClick={() => editButtonHandler?.(id)}
          >
            <Pencil size={20} />
          </Button>
        </div>
      )
    },
  },
]
