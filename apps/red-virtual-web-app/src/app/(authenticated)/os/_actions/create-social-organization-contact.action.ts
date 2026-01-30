'use server';

import {
  createSocialOrganizationContactUseCase, CreateSocialOrganizationContactInput
} from 'domain-clean/social-organization-contact/use-cases/create.use-case';

export const createSocialOrganizationContactAction = async (data: CreateSocialOrganizationContactInput) => {
  try {
    const contact = await createSocialOrganizationContactUseCase(data);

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
