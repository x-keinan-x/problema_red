import { formatDateToDDMMYYYY } from 'dates/formatters'
import { SelectedItemEntryType } from 'domain-clean/enums'
import { selectedItemEntryTypeTranslation } from 'translations'

import { type DataTableColumnDef } from 'ui'

export type RequiresSelectionHistoryColumns = {
  id: string
  displayId: string
  createdAt: string
  quantity: number
  entryType: SelectedItemEntryType
  packaging: string
}

export const getRequiresSelectionHistoryColumns =
  (): DataTableColumnDef<RequiresSelectionHistoryColumns>[] => [
    {
      id: 'displayId',
      accessorKey: 'displayId',
      header: '#',
      size: 200,
      cell: ({ getValue }) => {
        const displayId = getValue<string>()

        return <div title={displayId}>{displayId}</div>
      },
    },
    {
      id: 'createdAt',
      accessorKey: 'createdAt',
      header: 'Registrado',
      size: 200,
      cell: ({ getValue }) => {
        const createdAt = getValue<string>()

        return (
          <div className="w-[40px]" title={createdAt}>
            {formatDateToDDMMYYYY(createdAt)}
          </div>
        )
      },
    },
    {
      id: 'entryType',
      accessorKey: 'entryType',
      header: 'Tipo de entrada',
      size: 200,
      cell: ({ getValue }) => {
        const entryType = getValue<SelectedItemEntryType>()

        return <div title={entryType}>{selectedItemEntryTypeTranslation[entryType]}</div>
      },
    },
    {
      id: 'quantity',
      accessorKey: 'quantity',
      header: 'Cantidad',
      size: 200,
      cell: ({ getValue }) => {
        const quantity = getValue<number>()

        return <div title={String(quantity)}>{String(quantity)}</div>
      },
    },
    {
      id: 'packaging',
      accessorKey: 'packaging',
      header: 'Embalaje',
      size: 200,
      cell: ({ getValue }) => {
        const packaging = getValue<string>()

        return <div title={packaging}>{packaging}</div>
      },
    },
  ]
