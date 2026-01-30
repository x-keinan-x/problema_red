'use server'

import {
  createSealUseCase,
  CreateSealUseCaseParams,
} from 'domain-clean/seal/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createSealAction = async (data: CreateSealUseCaseParams) => {
  try {
    const result = await createSealUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el sello',
      }
    }

    revalidatePath('/seals')

    return {
      success: true,
      message: 'Sello creado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al crear el sello'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
