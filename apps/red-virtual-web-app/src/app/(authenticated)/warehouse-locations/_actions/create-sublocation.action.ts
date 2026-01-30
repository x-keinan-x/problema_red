'use server'

import {
  createWarehouseSublocationUseCase,
  CreateWarehouseSublocationUseCaseParams,
} from 'domain-clean/warehouse-sublocation/use-cases/create.use-case'

export const createSublocationAction = async (data: CreateWarehouseSublocationUseCaseParams) => {
  try {
    const result = await createWarehouseSublocationUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear la sububicación',
      }
    }

    return {
      success: true,
      message: 'Sububicación creada exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al crear la sububicación'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
