'use server'

import { softDeleteRequiresSelectionItemUseCase } from 'domain-clean/requires-selection-item/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export const softDeleteRequiresSelectionItemAction = async (
  id: string,
  requiresSelectionItemId: string,
  deletedReason?: string,
) => {
  try {
    const user = await getCurrentUserUseCase()

    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
        data: null,
      }
    }

    const result = await softDeleteRequiresSelectionItemUseCase({
      id,
      requiresSelectionItemId,
      deletedBy: user.id,
      deletedReason,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al eliminar el ítem que requiere selección',
        data: null,
      }
    }

    return {
      success: true,
      message: 'Ítem que requiere selección eliminado exitosamente',
      data: result.toObject(),
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'Error inesperado al eliminar el ítem que requiere selección',
      data: null,
    }
  }
}
