import { SimulationStatus, SimulationType } from 'domain-clean/enums'
import { Eye } from 'lucide-react'
import { simulationStatusTranslation, simulationTypeTranslation } from 'translations'

import { Button, DataTableColumnDef } from 'ui'

export type SimulationsColumns = {
  id: string
  displayId: number
  name: string
  status: SimulationStatus
  createdByUserName: string
  type: SimulationType
  createdAt: string
  fromDate: string
  toDate: string
}

export const getSimulationsColumns = (
  viewButtonHandler?: (id: string) => void,
): DataTableColumnDef<SimulationsColumns>[] => [
  {
    id: 'displayId',
    accessorKey: 'displayId',
    header: 'ID',
    size: 200,
    cell: ({ getValue }) => {
      const displayId = getValue<number>()

      return <div>{displayId}</div>
    },
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
    size: 150,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return <span>{name}</span>
    },
  },
  {
    id: 'status',
    accessorKey: 'status',
    header: 'Estado',
    size: 120,
    cell: ({ getValue }) => {
      const status = getValue<SimulationStatus>()
      
      return <span>{simulationStatusTranslation[status]}</span>
    },
  },
  {
    id: 'createdByUserName',
    accessorKey: 'createdByUserName',
    header: 'Autor',
    size: 120,
    cell: ({ getValue }) => {
      const createdByUserName = getValue<string>()

      return <span>{createdByUserName}</span>
    },
  },
  {
    id: 'type',
    accessorKey: 'type',
    header: 'Tipo',
    size: 120,
    cell: ({ getValue }) => {
      const type = getValue<SimulationType>()

      return <span>{simulationTypeTranslation[type]}</span>
    },
  },
  {
    id: 'createdAt',
    accessorKey: 'createdAt',
    header: 'Fecha de creación',
    size: 120,
    cell: ({ getValue }) => {
      const createdAt = getValue<string>()

      return <span>{createdAt}</span>
    },
  },
  {
    id: 'fromDate',
    accessorKey: 'fromDate',
    header: 'Desde',
    size: 120,
    cell: ({ getValue }) => {
      const fromDate = getValue<string>()

      return <span>{fromDate}</span>
    },
  },
  {
    id: 'toDate',
    accessorKey: 'toDate',
    header: 'Hasta',
    size: 120,
    cell: ({ getValue }) => {
      const toDate = getValue<string>()

      return <span>{toDate}</span>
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
