import { formatDateToDDMMYYYY } from 'dates'

import { AccordionDataTableColumnDef } from 'ui'

export interface DonationBoxItemColumnsData {
  id: string
  itemQuantity: number
  unitPrice: number
  expirationDate: string
}

export const getDonationBoxItemListColumns =
  (): AccordionDataTableColumnDef<DonationBoxItemColumnsData>[] => [
    {
      accessorKey: 'itemQuantity',
      header: 'Cantidad',
      cell: ({ row }) => <span className="text-sm">{row.getValue('itemQuantity') || '-'}</span>,
    },
    {
      accessorKey: 'unitPrice',
      header: 'Precio unitario',
      cell: ({ row }) => <span className="text-sm">{row.getValue('unitPrice') || '-'}</span>,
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
