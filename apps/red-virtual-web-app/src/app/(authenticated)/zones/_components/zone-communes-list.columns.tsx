import { Commune } from 'domain-clean/enums'
import { communeTranslation } from 'translations'

import { DataTableColumnDef, Switch } from 'ui'

export type ZoneCommuneColumns = {
  name: Commune
  active: boolean
}

export const getZoneCommuneColumns = (
  onToggleCommune?: (commune: Commune, active: boolean) => void,
): DataTableColumnDef<ZoneCommuneColumns>[] => [
  {
    id: 'name',
    accessorKey: 'name',
    header: 'Nombre',
    size: 250,
    cell: ({ getValue }) => {
      const name = getValue<Commune>()

      return (
        <div className="truncate" title={communeTranslation[name]}>
          {communeTranslation[name]}
        </div>
      )
    },
  },
  {
    id: 'active',
    accessorKey: 'active',
    header: 'Activo',
    size: 250,
    cell: ({ row }) => {
      const { name, active } = row.original

      return (
        <Switch checked={active} onCheckedChange={(checked) => onToggleCommune?.(name, checked)} />
      )
    },
  },
]
