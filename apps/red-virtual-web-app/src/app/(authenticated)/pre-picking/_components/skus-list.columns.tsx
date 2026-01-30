import { DataTableColumnDef } from 'ui'

export type SkusColumns = {
  id: string
  sublocationName: string
  productName: string
  skuCode: string
  gloss: string
  divisible: number
  quantity: number
  packagings: number
  dueDate: string
}

export const getSkusColumns = (
  sublocationName: string,
): DataTableColumnDef<SkusColumns>[] => [
  {
    id: 'sublocationName',
    accessorKey: 'sublocationName',
    header: 'SubUbicación',
    size: 80,
    meta: { rowSpan: true } as Record<string, unknown>,
    cell: ({ row }) => {
      const isFirstRow = row.index === 0
      
      if (!isFirstRow) {
        return null
      }

      return (
        <div className="flex w-full items-center justify-start">
          <div className="w-[80px] truncate" title={sublocationName}>
            {sublocationName}
          </div>
        </div>
      )
    },
  },
  {
    id: 'productName',
    accessorKey: 'productName',
    header: 'Producto',
    size: 120,
    cell: ({ getValue }) => {
      const productName = getValue<string>()

      return (
        <div className="w-[120px] truncate" title={productName}>
          {productName}
        </div>
      )
    },
  },
  {
    id: 'skuCode',
    accessorKey: 'skuCode',
    header: 'Sku',
    size: 80,
    cell: ({ getValue }) => {
      const skuCode = getValue<string>()

      return (
        <div className="w-[80px] truncate" title={skuCode}>
          {skuCode}
        </div>
      )
    },
  },
  {
    id: 'gloss',
    accessorKey: 'gloss',
    header: 'Glosa',
    size: 150,
    cell: ({ getValue }) => {
      const gloss = getValue<string>()

      return (
        <div className="w-[150px] truncate" title={gloss}>
          {gloss}
        </div>
      )
    },
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cantidad',
    size: 80,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return <div className="w-[80px] truncate">{quantity}</div>
    },
  },
  {
    id: 'divisible',
    accessorKey: 'divisible',
    header: 'Divisible por',
    size: 100,
    cell: ({ getValue }) => {
      const divisible = getValue<number>()

      return (
        <div className="w-[100px] truncate" title={String(divisible)}>
          {divisible}
        </div>
      )
    },
  },
  {
    id: 'packagings',
    accessorKey: 'packagings',
    header: 'Embalajes',
    size: 80,
    cell: ({ getValue }) => {
      const packagings = getValue<number>()

      return <div className="w-[80px] truncate">{packagings}</div>
    },
  },
  {
    id: 'dueDate',
    accessorKey: 'dueDate',
    header: 'Vencimiento',
    size: 100,
    cell: ({ getValue }) => {
      const dueDate = getValue<string>()

      return <div className="w-[100px] truncate">{dueDate}</div>
    },
  },
]
