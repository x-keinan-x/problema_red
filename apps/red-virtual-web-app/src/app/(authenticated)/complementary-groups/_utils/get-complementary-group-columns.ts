import { ComplementaryGroup as ComplementaryGroupEntity } from 'domain-clean/complementary-group/complementary-group.entity'

import { ComplementaryGroupColumns } from '../_components/complementary-group-list.columns'

export const getComplementaryGroupColumns = (
  complementaryGroups: ComplementaryGroupEntity[],
): ComplementaryGroupColumns[] => {
  return complementaryGroups.map((group) => {
    const groupData = group.toObject()

    return {
      id: group.id,
      groupNumber: group.displayId,
      name: group.name,
      productsCount: groupData.complementaryGroupToProducts?.length || 0,
      updatedAt: group.updatedAt,
    }
  })
}
