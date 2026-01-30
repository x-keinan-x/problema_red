import { ColumnDef } from '@tanstack/react-table'

export interface CenterPreassignedInventoryItem {
  id: string
  foodType: string
  category: string
  rations: number
}

export const getCenterPreassignedInventoryColumns = (): ColumnDef<CenterPreassignedInventoryItem>[] => [
  {
    accessorKey: 'foodType',
    header: 'Tipo Comida',
    size: 200,
    cell: ({ row }) => (
      <div className="text-sm">
        {row.getValue('foodType')}
      </div>
    ),
  },
  {
    accessorKey: 'category',
    header: 'Categoría',
    size: 200,
    cell: ({ row }) => (
      <div className="text-sm">
        {row.getValue('category')}
      </div>
    ),
  },
  {
    accessorKey: 'rations',
    header: 'Raciones',
    size: 120,
    cell: ({ row }) => (
      <div className="text-sm">
        {row.getValue('rations')}
      </div>
    ),
  },
]
