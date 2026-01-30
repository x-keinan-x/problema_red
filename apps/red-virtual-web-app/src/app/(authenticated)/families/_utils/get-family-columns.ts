import { Family } from 'domain-clean/family/family.entity'

import { FamilyColumns } from '../_components/family-list.columns'

export const getFamilyColumns = (families: Family[]): FamilyColumns[] => {
  return families.map((family) => {
    return {
      id: family.id,
      name: family.name ?? '-',
      isFood: family.isFood,
      description: family.description,
      assignmentModel: family.assignmentModel,
      recoveryRate: family.recoveryRate ?? 0,
      payrollQuestion: family.payrollQuestion,
      requiresSize: family.requiresSize,
      minAge: family.minAge,
      maxAge: family.maxAge,
      gender: family.gender,
      productsCount: family.products?.length ?? 0,
      updatedAt: family.updatedAt ?? '',
      updatedBy: family.deletedBy ?? 'Sistema',
    }
  })
}
