'use server'

import {
  updateWarehouseSublocationUseCase,
  UpdateWarehouseSublocationUseCaseParams,
} from 'domain-clean/warehouse-sublocation/use-cases/update.use-case'

export const updateSublocationAction = async (data: UpdateWarehouseSublocationUseCaseParams) => {
  try {
    const result = await updateWarehouseSublocationUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar la sububicación',
      }
    }

    return {
      success: true,
      message: 'Sububicación actualizada exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar la sububicación'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
