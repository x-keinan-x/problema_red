import { Pencil } from 'lucide-react'

import { Button, DataTableColumnDef, Switch } from 'ui'

export type WarehouseLocationsColumns = {
  id: string
  name: string
  abbreviation: string
  isActive: boolean
  sublocationsCount: number
  inventoryItemsCount: number
}

export const getWarehouseLocationsColumns = (
  editButtonHandler?: (id: string) => void,
  detailButtonHandler?: (id: string, tab?: 'sublocations' | 'skus') => void,
): DataTableColumnDef<WarehouseLocationsColumns>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
    size: 150,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[150px]" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'abbreviation',
    accessorKey: 'abbreviation',
    header: 'Abreviación',
    size: 80,
    cell: ({ getValue }) => {
      const abbreviation = getValue<string>()

      return <div className="w-[80px] truncate">{abbreviation}</div>
    },
  },
  {
    id: 'isActive',
    accessorKey: 'isActive',
    header: 'Vigente',
    size: 80,
    cell: ({ getValue }) => {
      const isActive = getValue<boolean>()

      return (
        <div className="w-[80px]">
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
    id: 'sublocationsCount',
    accessorKey: 'sublocationsCount',
    header: 'Cant. sububicaciones',
    size: 80,
    cell: ({ getValue, row }) => {
      const sublocationsCount = getValue<number>()
      const id = row.original.id

      return (
        <Button
          variant="link"
          className="text-sm text-blue-600"
          onClick={(e) => {
            e.stopPropagation()
            detailButtonHandler?.(id, 'sublocations')
          }}
        >
          {sublocationsCount}
        </Button>
      )
    },
  },
  {
    id: 'inventoryItemsCount',
    accessorKey: 'inventoryItemsCount',
    header: 'Cant. Sku',
    size: 80,
    cell: ({ getValue, row }) => {
      const inventoryItemsCount = getValue<number>()
      const id = row.original.id

      return (
        <Button
          variant="link"
          className="text-sm text-blue-600"
          onClick={(e) => {
            e.stopPropagation()
            detailButtonHandler?.(id, 'skus')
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
            onClick={() => editButtonHandler?.(id)}
            className="size-8 p-0"
          >
            <Pencil size={20} />
          </Button>
        </div>
      )
    },
  },
]
