import { SubstituteGroupToProductRepository } from 'database/repositories'

export const deleteProductFromSubstituteGroupUseCase = async (substituteGroupId: string, productId: string): Promise<boolean> => {
  const substituteGroupToProductRepository = new SubstituteGroupToProductRepository()
  
  return substituteGroupToProductRepository.deleteByComposite({ substituteGroupId, productId })
}

