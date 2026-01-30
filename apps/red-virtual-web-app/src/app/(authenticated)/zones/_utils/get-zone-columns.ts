import { Zone as ZoneEntity } from 'domain-clean/zone/zone.entity'

import { ZoneColumns } from '../_components/zone-list.columns'

export const getZoneColumns = (zones: ZoneEntity[]): ZoneColumns[] => {
  return zones.map((zone) => {
    return {
      id: zone.id,
      displayId: zone.displayId,
      name: zone.name,
      communesCount: zone.communes?.length ?? 0,
    }
  })
}
