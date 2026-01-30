import { Plus } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type AvailableCentersColumns = {
  id: string
  osDisplayId: number
  osName: string
  osLegalName: string | null
  centerName: string
}

export const getAvailableCentersColumns = (
  onAddCenter: (centerId: string) => void,
): DataTableColumnDef<AvailableCentersColumns>[] => [
  {
    id: 'osDisplayId',
    accessorKey: 'osDisplayId',
    header: 'N° OS',
    size: 100,
    cell: ({ getValue }) => {
      const displayId = getValue<number>()

      return (
        <div className="w-[100px] truncate" title={String(displayId)}>
          {displayId}
        </div>
      )
    },
  },
  {
    id: 'osName',
    accessorKey: 'osName',
    header: 'Nombre OS',
    size: 150,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[150px] truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'osLegalName',
    accessorKey: 'osLegalName',
    header: 'Razón Social',
    size: 250,
    cell: ({ getValue }) => {
      const legalName = getValue<string | null>()

      return (
        <div className="w-[250px] truncate" title={legalName || ''}>
          {legalName || '-'}
        </div>
      )
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Nombre Centro',
    size: 200,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[200px] truncate" title={name}>
          {name}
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
            icon={<Plus size={16} />}
            className="border-0 px-2"
            onClick={() => onAddCenter(id)}
          />
        </div>
      )
    },
  },
]
