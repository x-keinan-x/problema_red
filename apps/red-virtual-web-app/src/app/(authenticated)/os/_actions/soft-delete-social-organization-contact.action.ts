'use server';

import {
  softDeleteSocialOrganizationContactUseCase
} from 'domain-clean/social-organization-contact/use-cases/soft-delete.use-case';
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases';

export const softDeleteSocialOrganizationContactAction = async (
  id: string, 
) => {
  try {
    const user = await getCurrentUserUseCase();
    
    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
      };
    }
    
    const result = await softDeleteSocialOrganizationContactUseCase({ 
      id,
      deletedBy: user.id,
      deletedReason: 'Eliminado por el usuario'
    });

    if (!result) {
      return {
        success: false,
        message: 'Error al eliminar el contacto',
      };
    }

    return {
      success: true,
      message: 'Contacto eliminado exitosamente',
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error interno del servidor',
    };
  }
};
