import {
  ComplementaryGroupRepository,
  ComplementaryGroupToProductRepository,
} from 'database/repositories'
import { unitOfWork } from 'database/unit-of-work'

type SoftDeleteComplementaryGroupParams = {
  id: string
  deletedBy: string
  deletedReason?: string | null
}

type SoftDeleteComplementaryGroupResult = {
  complementaryGroupDeleted: boolean
  relationsDeleted: number
}

export const softDeleteComplementaryGroupUseCase = async (
  params: SoftDeleteComplementaryGroupParams,
): Promise<SoftDeleteComplementaryGroupResult> => {
  const complementaryGroupRepository = new ComplementaryGroupRepository()
  const complementaryGroupToProductRepository = new ComplementaryGroupToProductRepository()

  const complementaryGroup = await complementaryGroupRepository.getById(params.id)

  if (!complementaryGroup) {
    throw new Error(`Complementary group with id ${params.id} not found`)
  }

  if (complementaryGroup.deletedAt) {
    throw new Error(`Complementary group ${params.id} is already deleted`)
  }

  const summary: SoftDeleteComplementaryGroupResult = {
    complementaryGroupDeleted: false,
    relationsDeleted: 0,
  }

  await unitOfWork.startTransaction(async (tx) => {
    // Set transaction context for all repositories
    complementaryGroupRepository.setContext(tx)
    complementaryGroupToProductRepository.setContext(tx)

    const deleteData = {
      deletedBy: params.deletedBy,
      deletedReason: params.deletedReason ?? null,
    }

    // 1. Get all relations for this complementary group
    const relationIds = await complementaryGroupToProductRepository.getProductIdsByGroupId(
      params.id,
    )

    if (relationIds.length > 0) {
      // 2. Get the actual relation records to delete
      const relations = await complementaryGroupToProductRepository.getProductsByGroupId(params.id)
      const relationRecordIds = relations.map((rel) => rel.id)

      // 3. Soft delete all relations
      const deletedRelations = await complementaryGroupToProductRepository.softDeleteMany(
        relationRecordIds,
        {
          ...deleteData,
          deletedReason: `Cascade delete from complementary group ${params.id}: ${params.deletedReason || 'Complementary group deleted'}`,
        },
      )
      summary.relationsDeleted = deletedRelations
      if (relationRecordIds.length > 0 && deletedRelations !== relationRecordIds.length) {
        throw new Error('Inconsistent deletion: not all relations were soft-deleted')
      }
    }

    // 4. Finally, soft delete the complementary group itself
    const complementaryGroupDeleted = await complementaryGroupRepository.softDelete(
      params.id,
      deleteData,
    )
    summary.complementaryGroupDeleted = complementaryGroupDeleted
  })

  return summary
}
