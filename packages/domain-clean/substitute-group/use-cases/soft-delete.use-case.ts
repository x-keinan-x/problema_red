import {
  SubstituteGroupRepository,
  SubstituteGroupToProductRepository,
} from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'

type SoftDeleteSubstituteGroupParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

type SoftDeleteSubstituteGroupResult = {
  substituteGroupDeleted: boolean
  relationsDeleted: number
}

export const softDeleteSubstituteGroupUseCase = async (
  params: SoftDeleteSubstituteGroupParams,
): Promise<SoftDeleteSubstituteGroupResult> => {
  const substituteGroupRepository = new SubstituteGroupRepository()
  const substituteGroupToProductRepository = new SubstituteGroupToProductRepository()

  const substituteGroup = await substituteGroupRepository.getById(params.id)

  if (!substituteGroup) {
    throw new Error(`Substitute group with id ${params.id} not found`)
  }

  if (substituteGroup.deletedAt) {
    throw new Error(`Substitute group ${params.id} is already deleted`)
  }

  const summary: SoftDeleteSubstituteGroupResult = {
    substituteGroupDeleted: false,
    relationsDeleted: 0,
  }

  await unitOfWork.startTransaction(async (tx) => {
    // Set transaction context for all repositories
    substituteGroupRepository.setContext(tx)
    substituteGroupToProductRepository.setContext(tx)

    const deleteData = {
      deletedBy: params.deletedBy,
      deletedReason: params.deletedReason ?? null,
    }

    // 1. Get all relations for this substitute group
    const relations = await substituteGroupToProductRepository.getProductsByGroupId(params.id)
    const relationIds = relations.map((relation) => relation.id)

    if (relationIds.length > 0) {
      // 2. Soft delete all relations using the relation IDs
      const deletedRelations = await substituteGroupToProductRepository.softDeleteMany(
        relationIds,
        {
          ...deleteData,
          deletedReason: `Cascade delete from substitute group ${params.id}: ${params.deletedReason || 'Substitute group deleted'}`,
        },
      )
      summary.relationsDeleted = deletedRelations
      if (relationIds.length > 0 && deletedRelations !== relationIds.length) {
        throw new Error('Inconsistent deletion: not all relations were soft-deleted')
      }
    }

    // 4. Finally, soft delete the substitute group itself
    const substituteGroupDeleted = await substituteGroupRepository.softDelete(params.id, deleteData)
    summary.substituteGroupDeleted = substituteGroupDeleted
  })

  return summary
}
