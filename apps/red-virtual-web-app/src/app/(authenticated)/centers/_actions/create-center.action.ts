'use server'

import { createCenterUseCase, CreateCenterUseCaseParams } from 'domain-clean/center/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createCenterAction = async (data: CreateCenterUseCaseParams) => {
  try {
    const result = await createCenterUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el centro',
      }
    }

    revalidatePath('/os')

    return {
      success: true,
      message: 'Centro creado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al crear el centro'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
