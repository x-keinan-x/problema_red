import { X } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export type CenterGroupCentersColumns = {
  id: string
  osDisplayId: number
  osName: string
  osLegalName: string | null
  centerName: string
}

export const getCenterGroupCentersColumns = (
  onRemoveCenters?: (centerIds: string[]) => void,
): DataTableColumnDef<CenterGroupCentersColumns>[] => {
  const columns: DataTableColumnDef<CenterGroupCentersColumns>[] = [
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
  ]

  if (onRemoveCenters) {
    columns.push({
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
              icon={<X size={16} />}
              className="border-0 px-2"
              onClick={() => onRemoveCenters([id])}
            />
          </div>
        )
      },
    })
  }

  return columns
}
