'use server'

import { updateCenterNonFoodDetailsUseCase, UpdateCenterNonFoodDetailsUseCaseParams } from 'domain-clean/center/use-cases/update-center-non-food-details.use-case'

export const updateCenterNonFoodDetailsAction = async (data: UpdateCenterNonFoodDetailsUseCaseParams) => {
  try {
    const result = await updateCenterNonFoodDetailsUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar los detalles no alimenticios del centro',
      }
    }

    return {
      success: true,
      message: 'Detalles no alimenticios del centro actualizados exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar los detalles no alimenticios del centro'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
