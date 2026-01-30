import { Eye } from 'lucide-react'

import { DataTableColumnDef, Button } from 'ui'

export type RDTBoxesColumns = {
  id: string
  boxType: string
  centerName: string
  boxNumber: string
  storeName: string
  address: string
}

export const getRDTBoxesColumns = (
  viewButtonHandler?: (id: string) => void,
): DataTableColumnDef<RDTBoxesColumns>[] => [
  {
    id: 'boxType',
    accessorKey: 'boxType',
    header: 'Tipo de caja',
    size: 187,
    cell: ({ getValue }) => {
      const boxType = getValue<string>()

      return (
        <div className="w-[187px]" title={boxType}>
          {boxType}
        </div>
      )
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    size: 240,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[240px]" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'boxNumber',
    accessorKey: 'boxNumber',
    header: 'Cajas',
    size: 155,
    cell: ({ getValue }) => {
      const boxNumber = getValue<string>()

      return (
        <div className="w-[155px]" title={boxNumber}>
          {boxNumber}
        </div>
      )
    },
  },
  {
    id: 'storeName',
    accessorKey: 'storeName',
    header: 'Local',
    size: 222,
    cell: ({ getValue }) => {
      const storeName = getValue<string>()

      return (
        <div className="w-[222px]" title={storeName}>
          {storeName}
        </div>
      )
    },
  },
  {
    id: 'address',
    accessorKey: 'address',
    header: 'Dirección',
    size: 307,
    cell: ({ getValue }) => {
      const address = getValue<string>()

      return (
        <div className="w-[307px]" title={address}>
          {address}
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
            onClick={() => viewButtonHandler?.(id)}
            className="size-8 p-0"
          >
            <Eye size={20} />
          </Button>
        </div>
      )
    },
  },
]
