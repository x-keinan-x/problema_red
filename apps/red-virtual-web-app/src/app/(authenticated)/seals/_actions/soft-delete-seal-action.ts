'use server'

import { softDeleteSealUseCase } from 'domain-clean/seal/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export const softDeleteSealAction = async (id: string, deletedReason?: string) => {
  try {
    const user = await getCurrentUserUseCase()

    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
        data: null,
      }
    }

    const result = await softDeleteSealUseCase({
      id,
      deletedBy: user.id,
      deletedReason,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al eliminar el sello',
        data: null,
      }
    }

    return {
      success: true,
      message: 'Sello eliminado exitosamente',
      data: result,
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error inesperado al eliminar el sello',
      data: null,
    }
  }
}
