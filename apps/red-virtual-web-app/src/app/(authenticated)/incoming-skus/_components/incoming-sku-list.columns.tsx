import { Link } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type IncomingSkuColumn = {
  id: string
  displayId: number
  offerorId: string
  offerorName: string
  offerorSkuCode: string
  skuGloss: string
  skuBrand: string
}

export const getIncomingSkuColumns = (
  linkButtonHandler?: (id: string, offerorId: string, offerorCode: string) => void,
): DataTableColumnDef<IncomingSkuColumn>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'Código',
    size: 200,
    cell: ({ getValue }) => {
      const displayId = getValue<number>()

      return (
        <div className="truncate" title={String(displayId)}>
          {displayId}
        </div>
      )
    },
  },
  {
    id: 'offerorName',
    accessorKey: 'offerorName',
    header: 'Oferente',
    size: 200,
    cell: ({ getValue }) => {
      const offerorName = getValue<string>()

      return (
        <div className="truncate" title={offerorName}>
          {offerorName}
        </div>
      )
    },
  },
  {
    id: 'offerorSkuCode',
    accessorKey: 'offerorSkuCode',
    header: 'Sku oferente',
    size: 200,
    cell: ({ getValue }) => {
      const offerorSkuCode = getValue<string>()

      return (
        <div className="truncate" title={offerorSkuCode}>
          {offerorSkuCode}
        </div>
      )
    },
  },
  {
    id: 'skuGloss',
    accessorKey: 'skuGloss',
    header: 'Producto',
    size: 200,
    cell: ({ getValue }) => {
      const skuGloss = getValue<string>()

      return (
        <div className="truncate" title={skuGloss}>
          {skuGloss}
        </div>
      )
    },
  },
  {
    id: 'skuBrand',
    accessorKey: 'skuBrand',
    header: 'Marca',
    size: 200,
    cell: ({ getValue }) => {
      const skuBrand = getValue<string>()

      return (
        <div className="truncate" title={skuBrand}>
          {skuBrand}
        </div>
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
      const offerorId = row.original.offerorId
      const offerorCode = row.original.offerorSkuCode

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Button
            onClick={() => linkButtonHandler?.(id, offerorId, offerorCode)}
            variant="link"
            icon={<Link size={24} />}
          />
        </div>
      )
    },
  },
]
