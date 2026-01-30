import { DataTableColumnDef } from 'ui'

export interface CenterInventoryItemData {
  id: string
  product: string
  dueDate: string | null
  deliveryDate: string | null
  stock: number | null
  daysCovered: number | null
}

export const getCenterInventoryColumns = (): DataTableColumnDef<CenterInventoryItemData>[] => [
  {
    accessorKey: 'product',
    header: 'Producto',
    cell: ({ getValue }) => <span className="text-sm">{getValue<string>() || '-'}</span>,
  },
  {
    accessorKey: 'dueDate',
    header: 'Fecha Vencimiento',
    cell: ({ getValue }) => {
      const date = getValue<string | null>()
      
      return (
        <span className="text-sm">
          {date ? new Date(date).toLocaleDateString('es-CL') : '-'}
        </span>
      )
    },
  },
  {
    accessorKey: 'deliveryDate',
    header: 'Fecha Entrega',
    cell: ({ getValue }) => {
      const date = getValue<string | null>()
      
      return (
        <span className="text-sm">
          {date ? new Date(date).toLocaleDateString('es-CL') : '-'}
        </span>
      )
    },
  },
  {
    accessorKey: 'stock',
    header: 'Stock disponible',
    cell: ({ getValue }) => <span className="text-sm">{getValue<number | null>() || '-'}</span>,
  },
  {
    accessorKey: 'daysCovered',
    header: 'Días Cubiertos',
    cell: ({ getValue }) => <span className="text-sm">{getValue<number | null>() || '-'}</span>,
  },
]

export const getCenterNonFoodInventoryColumns = (): DataTableColumnDef<CenterInventoryItemData>[] => [
  {
    accessorKey: 'product',
    header: 'Producto',
    cell: ({ getValue }) => <span className="text-sm">{getValue<string>() || '-'}</span>,
  },
  {
    accessorKey: 'dueDate',
    header: 'Fecha Vencimiento',
    cell: ({ getValue }) => {
      const date = getValue<string | null>()
      
      return (
        <span className="text-sm">
          {date ? new Date(date).toLocaleDateString('es-CL') : '-'}
        </span>
      )
    },
  },
  {
    accessorKey: 'deliveryDate',
    header: 'Fecha Entrega',
    cell: ({ getValue }) => {
      const date = getValue<string | null>()
      
      return (
        <span className="text-sm">
          {date ? new Date(date).toLocaleDateString('es-CL') : '-'}
        </span>
      )
    },
  },
  {
    accessorKey: 'stock',
    header: 'Stock disponible',
    cell: ({ getValue }) => <span className="text-sm">{getValue<number | null>() || '-'}</span>,
  },
  {
    accessorKey: 'daysCovered',
    header: 'Días Cubiertos',
    cell: ({ getValue }) => <span className="text-sm">{getValue<number | null>() || '-'}</span>,
  },
]

