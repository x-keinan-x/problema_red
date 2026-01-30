'use server'

import { updateCenterGroupUseCase, UpdateCenterGroupUseCaseParams } from 'domain-clean/center-group/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'

export const updateCenterGroupAction = async (data: UpdateCenterGroupUseCaseParams) => {
  try {
    const result = await updateCenterGroupUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el agrupador de centros',
      }
    }

    revalidatePath('/center-groups')

    return {
      success: true,
      message: 'Agrupador de centros actualizado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar el agrupador de centros'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
