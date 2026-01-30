import { CenterSupplyRequestType } from 'domain-clean/enums'
import { centerSupplyRequestTypeTranslation } from 'translations'

import { Checkbox, DataTableColumnDef } from 'ui'

import { CenterGroupSelectCell } from './center-group-select-cell'

export type PickingColumns = {
  id: string
  withdrawalTime: string
  socialOrganizationId: string
  socialOrganizationName: string
  centerId: string
  centerName: string
  centerUuid: string
  centerGroupId?: string
  centerGroupName?: string
  requestNumber: string
  itemsCount: number
  type: string
}

const getUniqueGroupId = (row: PickingColumns) => {
  return row.centerGroupId || `no-group-${row.centerId}`
}

const getGroupName = (row: PickingColumns) => {
  return row.centerGroupName || row.centerName
}

const getSelectedGroupIds = (table: {
  getSelectedRowModel: () => { rows: Array<{ original: PickingColumns }> }
}) => {
  const selectedRows = table.getSelectedRowModel().rows

  return new Set(selectedRows.map((r) => getUniqueGroupId(r.original)))
}

export const getPickingColumns = (
  centerGroups: { value: string; label: string }[],
): DataTableColumnDef<PickingColumns>[] => [
  {
    id: 'select',
    header: ({ table }) => {
      const isAllSelected = table.getIsAllPageRowsSelected()
      const selectedGroupIds = getSelectedGroupIds(table)
      const isDisabled = selectedGroupIds.size >= 10 && !isAllSelected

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
      const selectedGroupIds = getSelectedGroupIds(table)
      const currentGroupId = getUniqueGroupId(row.original)
      const isSelected = row.getIsSelected()
      const isDisabled = selectedGroupIds.size >= 10 && !selectedGroupIds.has(currentGroupId)

      return (
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => {
            if (!isDisabled) {
              row.toggleSelected(!!checked)
            }
          }}
          disabled={isDisabled}
          aria-label={`Seleccionar ${getGroupName(row.original)}`}
          onClick={(e) => e.stopPropagation()}
        />
      )
    },
  },
  {
    id: 'name',
    accessorKey: 'withdrawalTime',
    header: 'Hora Retiro',
    size: 200,
    cell: ({ getValue }) => <div>{getValue<string>()}</div>,
  },
  {
    id: 'socialOrganizationId',
    accessorKey: 'socialOrganizationId',
    header: 'Os ID',
    size: 150,
    cell: ({ getValue }) => {
      const socialOrganizationId = getValue<string>()

      return <span>{socialOrganizationId}</span>
    },
  },
  {
    id: 'socialOrganizationName',
    accessorKey: 'socialOrganizationName',
    header: 'Org. Social',
    size: 120,
    cell: ({ getValue }) => {
      const socialOrganizationName = getValue<string>()
      
      return <span>{socialOrganizationName}</span>
    },
  },
  {
    id: 'centerId',
    accessorKey: 'centerId',
    header: 'Cen ID',
    size: 100,
    cell: ({ getValue }) => {
      const centerId = getValue<string>()

      return <span>{centerId}</span>
    },
  },
  {
    id: 'centerName',
    accessorKey: 'centerName',
    header: 'Centro',
    size: 120,
    cell: ({ getValue }) => {
      const centerName = getValue<string>()

      return <span>{centerName}</span>
    },
  },
  {
    id: 'requestNumber',
    accessorKey: 'requestNumber',
    header: 'N° Solicitud',
    size: 120,
    cell: ({ getValue }) => {
      const requestNumber = getValue<string>()

      return <span>{requestNumber}</span>
    },
  },
  {
    id: 'itemsCount',
    accessorKey: 'itemsCount',
    header: 'Items',
    size: 120,
    cell: ({ getValue }) => {
      const itemsCount = getValue<number>()

      return <span>{itemsCount}</span>
    },
  },
  {
    id: 'type',
    accessorKey: 'type',
    header: 'Tipo',
    size: 120,
    cell: ({ getValue }) => {
      const type = getValue<CenterSupplyRequestType>()

      return <span>{centerSupplyRequestTypeTranslation[type]}</span>
    },
  },
  {
    id: 'centerGroup',
    header: 'Agrupador',
    size: 160,
    cell: ({ row }) => (
      <CenterGroupSelectCell
        centerId={row.original.centerUuid}
        currentGroupId={row.original.centerGroupId}
        options={centerGroups}
      />
    ),
  },
]
