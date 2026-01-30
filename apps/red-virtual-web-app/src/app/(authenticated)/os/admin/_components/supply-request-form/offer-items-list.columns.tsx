import { formatDateToDDMMYYYY } from 'dates'

import { DataTableColumnDef } from 'ui'

export interface OfferItemData {
  id: string
  product: string
  quantity: number
  dueDate: string | null
}

export const getOfferItemsColumns = (): DataTableColumnDef<OfferItemData>[] => [
  {
    accessorKey: 'product',
    header: 'Producto',
    size: 350,
    cell: ({ getValue }) => {
      const product = getValue<string>()

      return (
        <div className="w-[350px] truncate" title={product || '-'}>
          {product || '-'}
        </div>
      )
    },
  },
  {
    accessorKey: 'quantity',
    header: 'Cantidad',
    size: 80,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()
      const value = quantity || '-'

      return (
        <div className="w-[80px] text-center" title={value.toString()}>
          {value}
        </div>
      )
    },
  },
  {
    accessorKey: 'dueDate',
    header: 'Fecha de vencimiento',
    size: 80,
    cell: ({ getValue }) => {
      const date = getValue<string | null>()
      const formattedDate = date ? formatDateToDDMMYYYY(date) : '-'

      return (
        <div className="w-[80px] text-center" title={formattedDate}>
          {formattedDate}
        </div>
      )
    },
  },
]
