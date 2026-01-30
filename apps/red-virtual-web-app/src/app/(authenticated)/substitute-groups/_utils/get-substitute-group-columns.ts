import { SubstituteGroup as SubstituteGroupEntity } from 'domain-clean/substitute-group/substitute-group.entity'

import { SubstituteGroupColumns } from '../_components/substitute-group-list.columns'

export const getSubstituteGroupColumns = (substituteGroups: SubstituteGroupEntity[]): SubstituteGroupColumns[] => {

  return substituteGroups.map((group) => {
    const groupData = group.toObject()

    return {
      id: group.id,
      groupNumber: group.displayId,
      name: group.name,
      productsCount: groupData.substituteGroupToProducts?.length || 0,
      updatedAt: group.updatedAt,
    }
  })
}
