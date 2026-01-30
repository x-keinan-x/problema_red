import { DistributionChannel } from 'domain-clean/enums'
import { EllipsisVertical, Eye } from 'lucide-react'
import { distributionChannelTranslation } from 'translations'

import { Checkbox, DataTableColumnDef, Menubar, MenuTriggerData } from 'ui'

export type PendingEntryDispatchGuideColumn = {
  id: string
  guideDate: string
  guideNumber: number
  distributionChannel: DistributionChannel
  receptionDate: string | null
  offerorId: string | null
  offerorName: string
  offerorRut: string
  offerorAddress: string
  offerorLegalRepresentativeName: string
  offerorLegalRepresentativeRut: string
}

const getMenuData = (
  id: string,
  viewGuideDispatchButtonHandler?: (id: string) => void,
): MenuTriggerData[] => [
  {
    id: `row-actions-${id}`,
    icon: EllipsisVertical,
    items: [{ label: 'Ver GD', icon: Eye, onClick: () => viewGuideDispatchButtonHandler?.(id) }],
  },
]

export const getPendingEntryDispatchGuideColumns = (
  data?: PendingEntryDispatchGuideColumn[],
): DataTableColumnDef<PendingEntryDispatchGuideColumn>[] => {
  const hasSingleOfferor = data
    ? (() => {
        const validOfferorIds = data
          .filter((item) => item.offerorId && item.offerorId.trim() !== '')
          .map((item) => item.offerorId)

        return validOfferorIds.length > 0 && new Set(validOfferorIds).size === 1
      })()
    : false

  const getSelectedOfferorId = (table: {
    getSelectedRowModel: () => { rows: Array<{ original: PendingEntryDispatchGuideColumn }> }
  }) => {
    const selectedRows = table.getSelectedRowModel().rows

    if (selectedRows.length === 0) return null

    return selectedRows[0].original.offerorId
  }

  return [
    {
      id: 'select',
      header: ({ table }) => {
        const isDisabled = !hasSingleOfferor
        const isAllSelected = table.getIsAllPageRowsSelected()

        return (
          <Checkbox
            checked={isAllSelected}
            onCheckedChange={(checked) => {
              if (!isDisabled) {
                table.toggleAllPageRowsSelected(!!checked)
              }
            }}
            disabled={isDisabled}
            aria-label="Seleccionar todos"
          />
        )
      },
      size: 50,
      enableSorting: false,
      enableHiding: false,
      cell: ({ row, table }) => {
        const selectedOfferorId = getSelectedOfferorId(table)
        const currentOfferorId = row.original.offerorId
        const isSelected = row.getIsSelected()
        const isDisabled = selectedOfferorId !== null && selectedOfferorId !== currentOfferorId

        return (
          <Checkbox
            checked={isSelected}
            onCheckedChange={(checked) => {
              if (!isDisabled) {
                row.toggleSelected(!!checked)
              }
            }}
            disabled={isDisabled}
            aria-label={`Seleccionar guía ${row.original.id}`}
            onClick={(e) => e.stopPropagation()}
          />
        )
      },
    },
    {
      id: 'guideDate',
      accessorKey: 'guideDate',
      header: 'Fecha Emisión',
      size: 120,
      cell: ({ getValue }) => {
        const guideDate = getValue<string>()

        return <div className="w-[120px] text-sm font-medium">{guideDate}</div>
      },
    },
    {
      id: 'offerorName',
      accessorKey: 'offerorName',
      header: 'Oferente',
      size: 120,
      cell: ({ getValue }) => {
        const offerorName = getValue<string>()

        return <div className="w-[120px] text-sm font-medium">{offerorName}</div>
      },
    },
    {
      id: 'guideNumber',
      accessorKey: 'guideNumber',
      header: 'Nº Guía',
      size: 120,
      cell: ({ getValue }) => {
        const guideNumber = getValue<number>()

        return <div className="w-[120px] text-sm font-medium">{guideNumber}</div>
      },
    },
    {
      id: 'distributionChannel',
      accessorKey: 'distributionChannel',
      header: 'Canal',
      size: 120,
      cell: ({ getValue }) => {
        const distributionChannel = getValue<DistributionChannel>()

        return (
          <div className="w-[120px] text-sm font-medium">
            {distributionChannelTranslation[distributionChannel]}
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
        const group = row.original

        return (
          <div onClick={(e) => e.stopPropagation()} className="flex items-center justify-center">
            <Menubar data={getMenuData(group.id)} />
          </div>
        )
      },
    },
  ]
}
