'use server'

import { updateFamilyUseCase, UpdateFamilyUseCaseParams } from 'domain-clean/family/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'

export const updateFamilyAction = async (data: UpdateFamilyUseCaseParams) => {
  try {
    const result = await updateFamilyUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar la familia',
      }
    }

    revalidatePath('/families')

    return {
      success: true,
      message: 'Familia actualizada exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar la familia'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
