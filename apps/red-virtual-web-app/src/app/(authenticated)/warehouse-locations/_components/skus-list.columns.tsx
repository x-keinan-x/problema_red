import { Move } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type SkusColumns = {
  id: string
  sublocationName: string
  sublocationId?: string
  offerorName: string
  skuCode: string
  gloss: string
  certificateGloss: string
}

export const getSkusColumns = (
  sublocationName: string,
  onMoveSku?: (sku: SkusColumns) => void
): DataTableColumnDef<SkusColumns>[] => [
  {
    id: 'sublocationName',
    accessorKey: 'sublocationName',
    header: 'SubUbicación',
    size: 120,
    meta: { rowSpan: true },
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[120px] truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'offerorName',
    accessorKey: 'offerorName',
    header: 'Oferente',
    size: 120,
    cell: ({ getValue }) => {
      const offerorName = getValue<string>()

      return (
        <div className="w-[120px] truncate" title={offerorName}>
          {offerorName}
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
    id: 'certificateGloss',
    accessorKey: 'certificateGloss',
    header: 'Glosa Certificado',
    size: 220,
    cell: ({ getValue }) => {
      const certificateGloss = getValue<string>()

      return (
        <div className="w-[220px] truncate" title={certificateGloss}>
          {certificateGloss}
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
      const sku = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Button
            variant="ghost"
            size="sm"
            className="size-8 p-0"
            onClick={() => onMoveSku?.(sku)}
          >
            <Move size={20} />
          </Button>
        </div>
      )
    },
  },
]
