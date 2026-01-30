'use server'

import { createCenterGroupUseCase, CreateCenterGroupUseCaseParams } from 'domain-clean/center-group/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createCenterGroupAction = async (data: CreateCenterGroupUseCaseParams) => {
  try {
    const result = await createCenterGroupUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el agrupador de centros',
      }
    }

    revalidatePath('/center-groups')

    return {
      success: true,
      message: 'Agrupador de centros creado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al crear el agrupador de centros'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
