'use server'

import {
  createFamilyUseCase,
  CreateFamilyUseCaseParams,
} from 'domain-clean/family/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createFamilyAction = async (data: CreateFamilyUseCaseParams) => {
  try {
    const result = await createFamilyUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear la familia',
      }
    }

    revalidatePath('/families')

    return {
      success: true,
      message: 'Familia creada exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al crear la familia'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
