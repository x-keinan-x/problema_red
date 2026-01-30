import { Eye } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type PendingRetrievalDirectColumns = {
  id: string
  boxType: string
  offerorId: string
  offerorName: string
  offerorStoreName: string
  retrievalDate: string
  retrievalTime: string
  totalWeight: number
  centerName: string
  offerorStoreAddress: string
}

export const getPendingRetrievalDirectColumns = (
  viewDetailsHandler?: (id: string) => void,
): DataTableColumnDef<PendingRetrievalDirectColumns>[] => [
  {
    id: 'boxType',
    accessorKey: 'boxType',
    header: 'Tipo de caja',
    size: 153,
    cell: ({ getValue }) => {
      const boxType = getValue<string>()

      return (
        <div className="w-[153px]" title={boxType}>
          {boxType}
        </div>
      )
    },
  },
  {
    id: 'offerorName',
    accessorKey: 'offerorName',
    header: 'Oferente',
    size: 178,
    cell: ({ getValue }) => {
      const offerorName = getValue<string>()

      return (
        <div className="w-[178px]" title={offerorName}>
          {offerorName}
        </div>
      )
    },
  },
  {
    id: 'offerorStoreName',
    accessorKey: 'offerorStoreName',
    header: 'Local',
    size: 187,
    cell: ({ getValue }) => {
      const offerorStoreName = getValue<string>()

      return (
        <div className="w-[187px]" title={offerorStoreName}>
          {offerorStoreName}
        </div>
      )
    },
  },
  {
    id: 'retrievalDate',
    accessorKey: 'retrievalDate',
    header: 'Fecha de retiro',
    size: 187,
    cell: ({ getValue }) => {
      const retrievalDate = getValue<string>()

      return (
        <div className="w-[187px]" title={retrievalDate}>
          {retrievalDate}
        </div>
      )
    },
  },
  {
    id: 'retrievalTime',
    accessorKey: 'retrievalTime',
    header: 'Horario de retiro',
    size: 161,
    cell: ({ getValue }) => {
      const retrievalTime = getValue<string>()

      return (
        <div className="w-[161px]" title={retrievalTime}>
          {retrievalTime}
        </div>
      )
    },
  },
  {
    id: 'offerorStoreAddress',
    accessorKey: 'offerorStoreAddress',
    header: 'Dirección',
    size: 308,
    cell: ({ getValue }) => {
      const offerorStoreAddress = getValue<string>()

      return (
        <div className="w-[308px]" title={offerorStoreAddress}>
          {offerorStoreAddress}
        </div>
      )
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    size: 189,
    cell: ({ getValue }) => {
      const centerName = getValue<string>()

      return (
        <div className="w-[189px]" title={centerName}>
          {centerName}
        </div>
      )
    },
  },
  {
    id: 'totalWeight',
    accessorKey: 'totalWeight',
    header: 'Peso total (kg)',
    size: 189,
    cell: ({ getValue }) => {
      const weight = getValue<number>()

      return (
        <div className="w-[189px]" title={weight.toString()}>
          {weight.toString()}
        </div>
      )
    },
  },
  {
    id: 'acciones',
    accessorKey: 'acciones',
    header: '',
    size: 48,
    enableSorting: false,
    enableHiding: false,
    meta: { sticky: 'right', stickyOffset: 0 },
    cell: ({ row }) => {
      const id = row.original.id

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => viewDetailsHandler?.(id)}
            className="size-8 p-0"
          >
            <Eye size={20} />
          </Button>
        </div>
      )
    },
  },
]
