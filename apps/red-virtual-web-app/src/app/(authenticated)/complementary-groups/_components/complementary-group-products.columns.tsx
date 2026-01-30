import { Trash2 } from 'lucide-react'

import { DataTableColumnDef, Button } from 'ui'

export type ComplementaryGroupProductColumns = {
  id: string
  name: string
  familyName: string
}

export const getComplementaryGroupProductsColumns = (
  onRemove?: (productId: string) => void,
): DataTableColumnDef<ComplementaryGroupProductColumns>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Producto',
    size: 200,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'familyName',
    accessorKey: 'familyName',
    header: 'Familia',
    size: 180,
    cell: ({ getValue }) => {
      const familyName = getValue<string>()

      return (
        <div className="w-[180px] truncate" title={familyName}>
          {familyName}
        </div>
      )
    },
  },
  {
    id: 'actions',
    header: '',
    size: 40,
    enableSorting: false,
    enableHiding: false,
    cell: ({ row }) => {
      const product = row.original

      return (
        <div className="flex items-center justify-center">
          <Button variant="ghost" size="icon" onClick={() => onRemove?.(product.id)}>
            <Trash2 size={16} />
          </Button>
        </div>
      )
    },
  },
]
