'use server';

import { updateCenterContactUseCase } from 'domain-clean/center-contact/use-cases/update.use-case';

export const deleteCenterContactAction = async (id: string) => {
  try {
    await updateCenterContactUseCase({ id, isActive: false });

    return {
      success: true,
      message: 'Contacto eliminado exitosamente',
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error interno del servidor',
      data: null
    };
  }
};
