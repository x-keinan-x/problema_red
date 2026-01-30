'use server'

import { deleteProductFromSubstituteGroupUseCase } from 'domain-clean/substitute-group/use-cases/delete-product-from-group.use-case'

export const deleteProductFromGroupAction = async (
  substituteGroupId: string,
  productId: string
) => {
  try {
    const success = await deleteProductFromSubstituteGroupUseCase(substituteGroupId, productId)
    
    return {
      success,
      message: success ? 'Producto removido exitosamente' : 'No se pudo remover el producto',
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Error desconocido'
    
    return {
      success: false,
      message,
    }
  }
}
