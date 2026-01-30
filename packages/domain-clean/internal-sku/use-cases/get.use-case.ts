import { InternalSkuRepository } from 'database/repositories'

export const getInternalSkuUseCase = async (
  id: string,
  includeRelations?: { internalSkuDetail: boolean; product: boolean },
) => {
  const internalSkuRepository = new InternalSkuRepository()

  const internalSku = await internalSkuRepository.getById(id, includeRelations)

  return internalSku
}
