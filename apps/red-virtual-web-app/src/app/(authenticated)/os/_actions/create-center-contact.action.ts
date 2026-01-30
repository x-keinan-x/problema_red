'use server';

import { createCenterContactUseCase, CreateCenterContactInput } from 'domain-clean/center-contact/use-cases/create.use-case';

export const createCenterContactAction = async (data: CreateCenterContactInput) => {
  try {
    const contact = await createCenterContactUseCase(data);

    if (!contact) {
      return {
        success: false,
        message: 'Error al crear el contacto',
        data: null
      };
    }

    return {
      success: true,
      message: 'Contacto creado exitosamente',
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error interno del servidor',
      data: null
    };
  }
};
