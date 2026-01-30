import { Pencil } from 'lucide-react'

import { Button, DataTableColumnDef } from 'ui'

export const EXCEPTION_COLUMN_ID = 'isException'

export type RecoveryRateColumns = {
  id: string
  displayId: number
  certificateGloss: string
  productName: string | null
  familyName: string | null
  isFood: boolean
  recoveryRate: number | null
  isException: boolean
  recoveryRateDeletedReason: string
}

export const getRecoveryRateColumns = (
  setEditDefaultValues?: React.Dispatch<
    React.SetStateAction<Partial<RecoveryRateColumns> | undefined>
  >,
): DataTableColumnDef<RecoveryRateColumns>[] => [
  {
    id: 'certificateGloss',
    accessorKey: 'certificateGloss',
    header: 'Sku',
    size: 180,
    cell: ({ getValue }) => {
      const certificateGloss = getValue<string>()

      return (
        <div className="w-[200px]" title={certificateGloss}>
          {certificateGloss}
        </div>
      )
    },
  },
  {
    id: 'isFood',
    accessorKey: 'isFood',
    header: 'Familia',
    size: 180,
    cell: ({ getValue }) => {
      const isFood = getValue<boolean>()

      return <div className="w-[80px] truncate">{isFood ? 'Alimento' : 'No alimento'}</div>
    },
  },
  {
    id: 'productName',
    accessorKey: 'productName',
    header: 'Producto',
    size: 180,
    cell: ({ getValue }) => {
      const certificateGloss = getValue<string>()

      return (
        <div className="w-[180px] truncate" title={certificateGloss}>
          {certificateGloss}
        </div>
      )
    },
  },
  {
    id: 'recoveryRate',
    accessorKey: 'recoveryRate',
    header: 'Tasa de recuperación',
    size: 180,
    cell: ({ getValue }) => {
      const recoveryRate = getValue<string>()

      return (
        <div className="w-[70px]" title={recoveryRate}>
          {'$' + recoveryRate}
        </div>
      )
    },
  },
  {
    id: EXCEPTION_COLUMN_ID,
    accessorKey: EXCEPTION_COLUMN_ID,
    header: EXCEPTION_COLUMN_ID,
  },
  {
    accessorKey: 'acciones',
    header: '',
    size: 48,
    enableSorting: false,
    enableHiding: false,
    meta: { sticky: 'right', stickyOffset: 0 },
    cell: ({ row }) => {
      const recoveyRateData = row.original

      return (
        <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
          <Button
            onClick={() => {
              setEditDefaultValues?.(recoveyRateData)
            }}
            icon={<Pencil size={20} />}
            variant="link"
          />
        </div>
      )
    },
  },
]
