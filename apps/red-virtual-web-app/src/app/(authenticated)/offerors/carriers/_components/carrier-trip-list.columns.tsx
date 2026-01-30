import { CarrierTripCharge, CarrierTripType } from 'domain-clean/enums'
import { carrierTripChargeTranslation, carrierTripTypeTranslation } from 'translations'

import { DataTableColumnDef } from 'ui'

export type CarrierTrip = {
  id: string
  quantity: number | null
  charge: CarrierTripCharge | null
  detail: string | null
  type: CarrierTripType | null
  dueDate: string | null
  scheduledStoreEntryId: string | null
  carrierId: string | null
  carrierName?: string | null
  offerorName?: string | null
  offerorStoreName?: string | null
  scheduledTime?: string | null
  scheduledDate?: string | null
}

export const getCarrierTripColumns = (): DataTableColumnDef<CarrierTrip>[] => [
  {
    id: 'offerorName',
    accessorKey: 'offerorName',
    header: 'Oferente',
    size: 150,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return <div className="text-sm">{name || '-'}</div>
    },
  },
  {
    id: 'offerorStoreName',
    accessorKey: 'offerorStoreName',
    header: 'Local',
    size: 150,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return <div className="text-sm">{name || '-'}</div>
    },
  },
  {
    id: 'carrierName',
    accessorKey: 'carrierName',
    header: 'Transporte',
    size: 150,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return <div className="text-sm">{name || '-'}</div>
    },
  },
  {
    id: 'quantity',
    accessorKey: 'quantity',
    header: 'Cantidad',
    size: 120,
    cell: ({ getValue }) => {
      const quantity = getValue<number>()

      return <div className="text-sm">{quantity ?? '-'}</div>
    },
  },
  {
    id: 'charge',
    accessorKey: 'charge',
    header: 'Carga',
    size: 130,
    cell: ({ getValue }) => {
      const charge = getValue<CarrierTripCharge>()

      return <span>{charge ? carrierTripChargeTranslation[charge] : '-'}</span>
    },
  },
  {
    id: 'detail',
    accessorKey: 'detail',
    header: 'Detalle',
    size: 150,
    cell: ({ getValue }) => {
      const detail = getValue<string>()

      return (
        <div className="w-[150px] truncate" title={detail || ''}>
          {detail || '-'}
        </div>
      )
    },
  },
  {
    id: 'type',
    accessorKey: 'type',
    header: 'Tipo',
    size: 130,
    cell: ({ getValue }) => {
      const type = getValue<CarrierTripType>()

      return <span>{type ? carrierTripTypeTranslation[type] : '-'}</span>
    },
  },
  {
    id: 'dueDate',
    accessorKey: 'dueDate',
    header: 'Fecha Vencimiento',
    size: 150,
    cell: ({ getValue }) => {
      const date = getValue<string>()
      if (!date) return '-'
      const formatted = new Date(date).toLocaleDateString('es-CL')

      return <div className="text-sm">{formatted}</div>
    },
  },
  {
    id: 'scheduledDate',
    accessorKey: 'scheduledDate',
    header: 'Día Programado',
    size: 150,
    cell: ({ getValue }) => {
      const date = getValue<string>()
      if (!date) return '-'
      const formatted = new Date(date).toLocaleDateString('es-CL')

      return <div className="text-sm">{formatted}</div>
    },
  },
  {
    id: 'scheduledTime',
    accessorKey: 'scheduledTime',
    header: 'Horario',
    size: 120,
    cell: ({ getValue }) => {
      const time = getValue<string>()

      return <div className="text-sm">{time || '-'}</div>
    },
  },
]
