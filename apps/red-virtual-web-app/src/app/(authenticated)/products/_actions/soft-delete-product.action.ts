'use server';

import { softDeleteProductUseCase } from 'domain-clean/product/use-cases/soft-delete.use-case';
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases';

export const softDeleteProductAction = async (
  id: string, 
  deletedReason?: string
) => {
  try {
    const user = await getCurrentUserUseCase();
    
    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
        data: null
      };
    }
    
    const result = await softDeleteProductUseCase({ 
      id, 
      deletedBy: user.id, 
      deletedReason 
    });

    if (!result) {
      return {
        success: false,
        message: 'Error al eliminar el producto',
        data: null
      };
    }

    return {
      success: true,
      message: 'Producto eliminado exitosamente',
      data: result
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error inesperado al eliminar el producto',
      data: null
    };
  }
};
