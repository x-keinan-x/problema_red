'use server'

import { Commune, Region } from 'domain-clean/enums'
import { updateZoneCommunesUseCase } from 'domain-clean/zone/use-cases/update-zone-communes.use-case'
import { revalidatePath } from 'next/cache'

export const updateZoneCommunesAction = async (data: {
  id: string
  communes: Commune[]
  regions: Region[]
}) => {
  try {
    const result = await updateZoneCommunesUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar las comunas de la zona',
      }
    }
    revalidatePath('/zones')

    return {
      success: true,
      message: 'Comunas de la zona actualizada exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Error al actualizar las comunas de la zona',
    }
  }
}
