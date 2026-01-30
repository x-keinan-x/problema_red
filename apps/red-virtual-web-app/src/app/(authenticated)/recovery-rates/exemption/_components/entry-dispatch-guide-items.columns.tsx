import { formatDateToDDMMYYYY } from 'dates'

import { DataTableColumnDef } from 'ui'

export type EntryDispatchGuideItemColumns = {
  skuGlossary: string
  quantity: number
  expirationDate: string
}

export const getEntryDispatchGuideItemsColumns = (): DataTableColumnDef<EntryDispatchGuideItemColumns>[] => [
  {
    id: 'skuGlossary',
    accessorKey: 'skuGlossary',
    header: 'Producto',
    size: 300,
    cell: ({ getValue }) => {
      const skuGlossary = getValue<string>()

      return (
        <div className="w-[300px] truncate text-sm" title={skuGlossary}>
          {skuGlossary}
        </div>
      )
    },
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cantidad',
    size: 120,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return (
        <div className="text-sm">
          {quantity}
        </div>
      )
    },
  },
  {
    id: 'expirationDate',
    accessorKey: 'expirationDate',
    header: 'Fecha Vencimiento',
    size: 150,
    cell: ({ getValue }) => {
      const expirationDate = getValue<string>()

      return (
        <div className="text-sm">
          {expirationDate ? formatDateToDDMMYYYY(expirationDate) : '-'}
        </div>
      )
    },
  },
]
