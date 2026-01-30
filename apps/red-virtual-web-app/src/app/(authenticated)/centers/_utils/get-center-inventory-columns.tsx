import { ColumnDef } from '@tanstack/react-table'

export interface CenterInventoryItem {
  id: string
  SKU: string
  dueDate: string | null
  deliveryDate: string | null
  stock: number
  daysCovered: number
}

export const getCenterInventoryColumns = (): ColumnDef<CenterInventoryItem>[] => [
  {
    accessorKey: 'SKU',
    header: 'Producto',
    size: 200,
    cell: ({ row }) => (
      <div className="text-sm font-medium">
        {row.getValue('SKU')}
      </div>
    ),
  },
  {
    accessorKey: 'dueDate',
    header: 'Fecha Vencimiento',
    size: 120,
    cell: ({ row }) => {
      const date = row.getValue('dueDate')

      return (
        <div className="text-xs">
          {date ? new Date(String(date)).toLocaleDateString('es-CL') : '-'}
        </div>
      )
    },
  },
  {
    accessorKey: 'deliveryDate',
    header: 'Fecha Entrega',
    size: 120,
    cell: ({ row }) => {
      const date = row.getValue('deliveryDate')
      
      return (
        <div className="text-xs">
          {date ? new Date(String(date)).toLocaleDateString('es-CL') : '-'}
        </div>
      )
    },
  },
  {
    accessorKey: 'stock',
    header: 'Stock',
    size: 80,
    cell: ({ row }) => (
      <div className="text-sm font-medium">
        {row.getValue('stock')}
      </div>
    ),
  },
  {
    accessorKey: 'daysCovered',
    header: 'Días Cubiertos',
    size: 100,
    cell: ({ row }) => (
      <div className="text-sm">
        {row.getValue('daysCovered')}
      </div>
    ),
  },
]
