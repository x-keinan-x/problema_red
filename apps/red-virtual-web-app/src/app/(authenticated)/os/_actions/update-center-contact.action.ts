'use server';

import { updateCenterContactUseCase, UpdateCenterContactInput } from 'domain-clean/center-contact/use-cases/update.use-case';

export const updateCenterContactAction = async (data: UpdateCenterContactInput) => {
  try {
    const contact = await updateCenterContactUseCase(data);

    if (!contact) {
      return {
        success: false,
        message: 'Error al actualizar el contacto',
        data: null
      };
    }

    return {
      success: true,
      message: 'Contacto actualizado exitosamente',
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error interno del servidor',
      data: null
    };
  }
};
