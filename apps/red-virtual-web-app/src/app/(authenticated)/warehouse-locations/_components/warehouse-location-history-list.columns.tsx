import { DataTableColumnDef } from 'ui'

export type WarehouseLocationHistoryColumns = {
  id: string
  skuCode: string
  gloss: string
  createdAt: string
  fromLocationName: string
  toLocationName: string
  createdByUserName: string
}

export const getWarehouseLocationHistoryColumns = (): DataTableColumnDef<WarehouseLocationHistoryColumns>[] => [
  {
    id: 'skuCode',
    accessorKey: 'skuCode',
    header: 'SKU',
    size: 100,
    cell: ({ getValue }) => {
      const skuCode = getValue<string>()

      return <div className="w-[100px] truncate">{skuCode}</div>
    },
  },
  {
    id: 'gloss',
    accessorKey: 'gloss',
    header: 'Nombre Producto',
    size: 200,
    cell: ({ getValue }) => {
      const gloss = getValue<string>()

      return <div className="w-[200px] truncate">{gloss}</div>
    },
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Fecha Último Movimiento',
    size: 200,
    cell: ({ getValue }) => {
      const createdAt = getValue<string>()

      return <div className="w-[200px] truncate">{createdAt}</div>
    },
  },
  {
    id: 'fromLocationName',
    accessorKey: 'fromLocationName',
    header: 'Desde',
    size: 200,
    cell: ({ getValue }) => {
      const fromLocationName = getValue<string>()

      return <div className="w-[200px] truncate">{fromLocationName}</div>
    },
  },
  {
    id: 'toLocationName',
    accessorKey: 'toLocationName',
    header: 'Hacia',
    size: 200,
    cell: ({ getValue }) => {
      const toLocationName = getValue<string>()

      return <div className="w-[200px] truncate">{toLocationName}</div>
    },
  },
  {
    id: 'createdByUserName',
    accessorKey: 'createdByUserName',
    header: 'Realizó el cambio',
    size: 200,
    cell: ({ getValue }) => {
      const createdByUserName = getValue<string>()

      return <div className="w-[200px] truncate">{createdByUserName}</div>
    },
  },
]
