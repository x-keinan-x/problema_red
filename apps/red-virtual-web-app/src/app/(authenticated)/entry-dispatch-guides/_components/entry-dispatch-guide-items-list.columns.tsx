import { formatDateToDDMMYYYY } from 'dates'

import { AccordionDataTableColumnDef } from 'ui'

export interface EntryDispatchGuideItemColumnsData {
  id: string
  code: string
  gloss: string
  packagingDescription: string
  packagingDivisible: string
  expirationDate: string
  itemQuantity: number
  packagingQuantity: number
  volumeWeight: number
  requiresSelection: boolean
}

export const getEntryDispatchGuideItemListColumns =
  (): AccordionDataTableColumnDef<EntryDispatchGuideItemColumnsData>[] => [
    {
      accessorKey: 'code',
      header: 'Sku',
      cell: ({ row }) => <span className="text-sm">{row.getValue('code') || '-'}</span>,
    },
    {
      accessorKey: 'gloss',
      header: 'Glosa',
      cell: ({ row }) => <span className="text-sm">{row.getValue('gloss') || '-'}</span>,
    },
    {
      accessorKey: 'packagingDescription',
      header: 'Embalaje',
      cell: ({ row }) => (
        <span className="text-sm">{row.getValue('packagingDescription') || '-'}</span>
      ),
    },
    {
      accessorKey: 'packagingDivisible',
      header: 'Divisible por',
      cell: ({ row }) => (
        <span className="text-sm">{row.getValue('packagingDivisible') || '-'}</span>
      ),
    },
    {
      accessorKey: 'expirationDate',
      header: 'Vencimiento',
      cell: ({ row }) => (
        <span className="text-sm">
          {formatDateToDDMMYYYY(row.getValue('expirationDate')) || '-'}
        </span>
      ),
    },
  ]
