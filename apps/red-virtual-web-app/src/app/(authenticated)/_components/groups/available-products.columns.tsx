import { DataTableColumnDef, Checkbox } from 'ui'

export type AvailableProductColumns = {
  id: string
  name: string
  familyName: string
}

export const getAvailableProductsColumns = (
  selectedProducts: string[],
  onSelectProduct: (productId: string, checked: boolean) => void,
): DataTableColumnDef<AvailableProductColumns>[] => [
  {
    id: 'select',
    header: '',
    size: 50,
    enableSorting: false,
    enableHiding: false,
    cell: ({ row }) => {
      const product = row.original
      const isSelected = selectedProducts.includes(product.id)

      return (
        <Checkbox
          checked={isSelected}
          onCheckedChange={(checked) => onSelectProduct(product.id, checked as boolean)}
          aria-label={`Seleccionar ${product.name}`}
        />
      )
    },
  },
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre Producto',
    size: 220,
    cell: ({ getValue }) => {
      const name = getValue<string>()

      return (
        <div className="w-[220px] truncate" title={name}>
          {name}
        </div>
      )
    },
  },
  {
    id: 'familyName',
    accessorKey: 'familyName',
    header: 'Familia',
    size: 180,
    cell: ({ getValue }) => {
      const familyName = getValue<string>()

      return (
        <div className="w-[180px] truncate" title={familyName}>
          {familyName}
        </div>
      )
    },
  },
]
