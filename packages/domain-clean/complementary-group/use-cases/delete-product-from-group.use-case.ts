import { ComplementaryGroupToProductRepository } from 'database/repositories'

export const deleteProductFromComplementaryGroupUseCase = async (complementaryGroupId: string, productId: string): Promise<boolean> => {
  const complementaryGroupToProductRepository = new ComplementaryGroupToProductRepository()
  
  return complementaryGroupToProductRepository.deleteByComposite({ complementaryGroupId, productId })
}

