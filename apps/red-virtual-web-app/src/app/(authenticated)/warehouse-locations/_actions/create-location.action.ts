'use server'

import {
  createWarehouseLocationUseCase,
  CreateWarehouseLocationUseCaseParams,
} from 'domain-clean/warehouse-location/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createLocationAction = async (data: CreateWarehouseLocationUseCaseParams) => {
  try {
    const result = await createWarehouseLocationUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear la ubicación',
      }
    }

    revalidatePath('/warehouse-locations')

    return {
      success: true,
      message: 'Ubicación creada exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al crear la ubicación'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
