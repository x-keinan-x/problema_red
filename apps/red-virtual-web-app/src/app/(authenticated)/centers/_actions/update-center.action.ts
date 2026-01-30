'use server'

import { updateCenterUseCase, UpdateCenterUseCaseParams } from 'domain-clean/center/use-cases/update.use-case'

export const updateCenterAction = async (data: UpdateCenterUseCaseParams) => {
  try {
    const result = await updateCenterUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el centro',
      }
    }

    return {
      success: true,
      message: 'Centro actualizado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar el centro'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
