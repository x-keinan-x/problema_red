import { Button, DataTableColumnDef } from 'ui'

export type PrePickingColumns = {
  id: string
  locationName: string
  skusCount: number
}

export const getPrePickingColumns = (
  handleDetail?: (id: string) => void,
): DataTableColumnDef<PrePickingColumns>[] => [
  {
    id: 'locationName',
    accessorKey: 'locationName',
    header: 'Ubicación',
    size: 150,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[150px]" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'skusCount',
    accessorKey: 'skusCount',
    header: 'Cantidad Skus',
    size: 80,
    cell: ({ getValue, row }) => {
      const skusCount = getValue<number>()
      const id = row.original.id

      return (
        <Button
          variant="link"
          className="text-sm text-blue-600"
          onClick={(e) => {
            e.stopPropagation()
            handleDetail?.(id)
          }}
        >
          {skusCount}
        </Button>
      )
    },
  },
]
