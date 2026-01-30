'use server'

import { deleteProductFromComplementaryGroupUseCase } from 'domain-clean/complementary-group/use-cases/delete-product-from-group.use-case'

export const deleteProductFromGroupAction = async (
  complementaryGroupId: string,
  productId: string,
) => {
  try {
    const success = await deleteProductFromComplementaryGroupUseCase(
      complementaryGroupId,
      productId,
    )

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
