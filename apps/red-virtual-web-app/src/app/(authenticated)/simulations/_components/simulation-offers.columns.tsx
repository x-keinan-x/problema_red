import { formatDateToDDMMYYYY } from 'dates'
import { OfferStatus } from 'domain-clean/enums'
import { offerStatusTranslation } from 'translations'

import { DataTableColumnDef } from 'ui'

export type SimulationOffersColumns = {
  id: string
  offerId: string
  centerName: string
  createdAt: string
  itemsCount: number
  status: OfferStatus
}

export const getSimulationOffersColumns = (): DataTableColumnDef<SimulationOffersColumns>[] => [
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    size: 200,
    cell: ({ getValue }) => {
      const centerName = getValue<string>()

      return <span>{centerName}</span>
    },
  },
  {
    id: 'itemsCount',
    accessorKey: 'itemsCount',
    header: 'Items',
    size: 100,
    cell: ({ getValue }) => {
      const itemsCount = getValue<number>()

      return <span>{itemsCount}</span>
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 150,
    cell: ({ getValue }) => {
      const status = getValue<OfferStatus>()

      return (
        <span>{offerStatusTranslation[status]}</span>
      )
    },
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Fecha de creación',
    size: 150,
    cell: ({ getValue }) => {
      const createdAt = getValue<string>()
      const formattedDate = createdAt ? formatDateToDDMMYYYY(createdAt) : '-'

      return <span>{formattedDate}</span>
    },
  },
]
