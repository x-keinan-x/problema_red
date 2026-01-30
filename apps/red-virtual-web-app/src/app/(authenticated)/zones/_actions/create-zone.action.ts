'use server'

import { createZoneUseCase } from 'domain-clean/zone/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createZoneAction = async (data: { name: string }) => {
  try {
    const result = await createZoneUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear zona',
      }
    }
    revalidatePath('/zones')

    return {
      success: true,
      message: 'Zona creada exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear zona',
    }
  }
}
