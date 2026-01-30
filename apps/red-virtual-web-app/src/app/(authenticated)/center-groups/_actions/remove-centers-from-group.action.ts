'use server'

import {
  removeCentersFromGroupUseCase,
  RemoveCentersFromGroupUseCaseParams,
} from 'domain-clean/center-group/use-cases/remove-centers.use-case'

export const removeCentersFromGroupAction = async (
  data: RemoveCentersFromGroupUseCaseParams,
) => {
  try {
    await removeCentersFromGroupUseCase(data)

    return {
      success: true,
      message: 'Centros eliminados del grupo exitosamente',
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
