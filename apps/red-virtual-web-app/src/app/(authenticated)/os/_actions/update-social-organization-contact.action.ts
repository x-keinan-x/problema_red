'use server';

import {
  updateSocialOrganizationContactUseCase, UpdateSocialOrganizationContactInput
} from 'domain-clean/social-organization-contact/use-cases/update.use-case';

export const updateSocialOrganizationContactAction = async (params: UpdateSocialOrganizationContactInput) => {
  try {
    const contact = await updateSocialOrganizationContactUseCase(params);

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
