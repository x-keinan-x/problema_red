'use server'

import { updateZoneUseCase } from 'domain-clean/zone/use-cases/update.use-case'
import { revalidatePath } from 'next/cache'

export const updateZoneAction = async (data: { id: string; name: string }) => {
  try {
    const result = await updateZoneUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar zona',
      }
    }
    revalidatePath('/zones')

    return {
      success: true,
      message: 'Zona actualizada exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al actualizar zona',
    }
  }
}
