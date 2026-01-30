import { DataTableColumnDef } from 'ui'

export type ItemsGroupDetailColumns = {
  id: string
  skuCode: string
  skuGloss: string
  packagingName: string
  expirationDate: string
  quantity: number
}

export const getItemsGroupDetailColumns = (): DataTableColumnDef<ItemsGroupDetailColumns>[] => [
  {
    id: 'skuCode',
    accessorKey: 'skuCode',
    header: 'Sku',
    size: 120,
    cell: ({ getValue }) => {
      const skuCode = getValue<string>()

      return <div className="text-sm font-medium">{skuCode}</div>
    },
  },
  {
    id: 'skuGloss',
    accessorKey: 'skuGloss',
    header: 'Glosa',
    size: 120,
    cell: ({ getValue }) => {
      const skuGloss = getValue<string>()

      return <div className="text-sm font-medium">{skuGloss}</div>
    },
  },
  {
    id: 'packagingName',
    accessorKey: 'packagingName',
    header: 'Embalaje',
    size: 120,
    cell: ({ getValue }) => {
      const packagingName = getValue<string>()

      return <div className="text-sm font-medium">{packagingName}</div>
    },
  },
  {
    id: 'expirationDate',
    accessorKey: 'expirationDate',
    header: 'Fecha Vencimiento',
    size: 120,
    cell: ({ getValue }) => {
      const expirationDate = getValue<string>()

      return <div className="text-sm font-medium">{expirationDate}</div>
    },
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cantidad',
    size: 120,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return <div className="text-sm font-medium">{quantity}</div>
    },
  },
]
