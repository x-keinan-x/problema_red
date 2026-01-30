'use server';

import { softDeleteFamilyUseCase } from 'domain-clean/family/use-cases/soft-delete.use-case';
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases';

export const softDeleteFamilyAction = async (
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
    
    const result = await softDeleteFamilyUseCase({ 
      id, 
      deletedBy: user.id, 
      deletedReason 
    });

    if (!result.familyDeleted) {
      return {
        success: false,
        message: 'Error al eliminar la familia',
        data: null
      };
    }

    return {
      success: true,
      message: `Familia eliminada exitosamente. Se eliminaron ${result.productsDeleted} productos y sus relaciones.`,
      data: result
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error inesperado al eliminar la familia',
      data: null
    };
  }
};
