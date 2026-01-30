'use server'

import { removeAllCentersFromGroupUseCase } from 'domain-clean/center-group/use-cases/remove-all-centers.use-case'

export const removeAllCentersFromGroupAction = async (centerGroupId: string) => {
  try {
    await removeAllCentersFromGroupUseCase({ centerGroupId })

    return {
      success: true,
      message: 'Todos los centros eliminados del grupo exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al eliminar los centros del grupo'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
