'use server'

import { softDeleteItemsGroupUseCase } from 'domain-clean/items-group/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export const softDeleteItemsGroupAction = async (id: string, deletedReason?: string) => {
  try {
    const user = await getCurrentUserUseCase()

    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
        data: null,
      }
    }

    const result = await softDeleteItemsGroupUseCase({
      id,
      deletedBy: user.id,
      deletedReason,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al eliminar el pallet',
        data: null,
      }
    }

    return {
      success: true,
      message: 'Pallet eliminado exitosamente',
      data: result.toObject(),
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error inesperado al eliminar el pallet',
      data: null,
    }
  }
}
