'use server'

import { deleteCenterGroupUseCase, DeleteCenterGroupUseCaseParams } from 'domain-clean/center-group/use-cases/delete.use-case'
import { revalidatePath } from 'next/cache'

export const deleteCenterGroupAction = async (data: DeleteCenterGroupUseCaseParams) => {
  try {
    await deleteCenterGroupUseCase(data)

    revalidatePath('/center-groups')

    return {
      success: true,
      message: 'Agrupador de centros eliminado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al eliminar el agrupador de centros'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
