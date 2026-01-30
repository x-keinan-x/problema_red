'use server'

import {
  updateWarehouseLocationUseCase,
  UpdateWarehouseLocationUseCaseParams,
} from 'domain-clean/warehouse-location/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'

export const updateLocationAction = async (data: UpdateWarehouseLocationUseCaseParams) => {
  try {
    const result = await updateWarehouseLocationUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar la ubicación',
      }
    }

    revalidatePath('/warehouse-locations')

    return {
      success: true,
      message: 'Ubicación actualizada exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar la ubicación'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
