import { formatDateToDDMMYYYY } from 'dates'
import { RecoveryRateExemptionRequestStatus } from 'domain-clean/enums'
import { Eye } from 'lucide-react'
import { recoveryRateExemptionRequestStatusTranslation } from 'translations'

import { Button, DataTableColumnDef } from 'ui'

export type RecoveryRateExemptionColumns = {
  id: string
  dispatchGuideGuideNumber: number
  centerName?: string
  offerorName?: string
  status: RecoveryRateExemptionRequestStatus
  createdByUserName: string
  createdAt: string
}

type RecoveryRateExemptionColumnsOptions = {
  entityColumn?: 'centerName' | 'offerorName'
}

export const getRecoveryRateExemptionColumns = (
  options?: RecoveryRateExemptionColumnsOptions,
  viewDetailsHandler?: (id: string) => void,
): DataTableColumnDef<RecoveryRateExemptionColumns>[] => {
  const columnKey = options?.entityColumn ?? 'centerName'

  const entityColumn: DataTableColumnDef<RecoveryRateExemptionColumns> =
    columnKey === 'offerorName'
      ? {
          id: 'offerorName',
          accessorKey: 'offerorName',
          header: 'Oferente',
          size: 180,
          cell: ({ getValue }) => {
            const offerorName = getValue<string>()

            return <div className="w-[120px] truncate">{offerorName}</div>
          },
        }
      : {
          id: 'centerName',
          accessorKey: 'centerName',
          header: 'Centro',
          size: 180,
          cell: ({ getValue }) => {
            const centerName = getValue<string>()

            return <div className="w-[120px] truncate">{centerName}</div>
          },
        }

  return [
    {
      id: 'dispatchGuideGuideNumber',
      accessorKey: 'dispatchGuideGuideNumber',
      header: 'Número de guía',
      size: 180,
      cell: ({ getValue }) => {
        const dispatchGuideGuideNumber = getValue<number>()

        return (
          <div className="w-[80px]" title={String(dispatchGuideGuideNumber)}>
            {dispatchGuideGuideNumber}
          </div>
        )
      },
    },
    entityColumn,
    {
      id: 'status',
      accessorKey: 'status',
      header: 'Estado',
      size: 180,
      cell: ({ getValue }) => {
        const status = getValue<RecoveryRateExemptionRequestStatus>()

        return (
          <div
            className="w-[80px] truncate"
            title={recoveryRateExemptionRequestStatusTranslation[status]}
          >
            {recoveryRateExemptionRequestStatusTranslation[status]}
          </div>
        )
      },
    },
    {
      id: 'createdByUserName',
      accessorKey: 'createdByUserName',
      header: 'Creada por',
      size: 180,
      cell: ({ getValue }) => {
        const createdByUserName = getValue<string>()

        return (
          <div className="w-[200px]" title={createdByUserName}>
            {createdByUserName}
          </div>
        )
      },
    },
    {
      id: 'createdAt',
      accessorKey: 'createdAt',
      header: 'Fecha de creación',
      size: 180,
      cell: ({ getValue }) => {
        const createdAt = getValue<string>()
        const formattedDate = formatDateToDDMMYYYY(createdAt)

        return (
          <div className="w-[180px]" title={formattedDate}>
            {formattedDate}
          </div>
        )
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
              icon={<Eye size={20} />}
              variant="link"
              onClick={() => viewDetailsHandler?.(id)}
            />
          </div>
        )
      },
    },
  ]
}
