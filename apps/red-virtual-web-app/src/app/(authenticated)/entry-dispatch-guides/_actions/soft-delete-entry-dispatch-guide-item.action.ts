'use server'

import { softDeleteEntryDispatchGuideItemUseCase } from 'domain-clean/entry-dispatch-guide-item/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

export const softDeleteEntryDispatchguideItemAction = async (
  id: string,
  entryDispatchGuideId: string,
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

    const result = await softDeleteEntryDispatchGuideItemUseCase({
      id,
      entryDispatchGuideId,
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
      message: 'Ítem eliminado exitosamente',
      data: result.toObject(),
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error inesperado al eliminar el ítem',
      data: null,
    }
  }
}
