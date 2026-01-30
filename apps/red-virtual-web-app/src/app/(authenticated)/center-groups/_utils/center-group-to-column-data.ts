import { CenterGroup } from 'domain-clean/center-group/center-group.entity'

import { CenterGroupColumns } from '../_components/center-group-list.columns'

export function centerGroupToColumnData(centerGroups: CenterGroup[]): CenterGroupColumns[] {
  return centerGroups.map((centerGroup) => ({
    id: centerGroup.id,
    name: centerGroup.name,
    distributionChannel: centerGroup.distributionChannel,
    isActive: centerGroup.isActive,
    centersCount: centerGroup.centers.length,
  }))
}
