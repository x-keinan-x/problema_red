'use server'

import { softDeleteDonationBoxItemUseCase } from 'domain-clean/donation-box-item/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { getPostgresErrorMessage } from 'utils'

export const softDeleteEntryDispatchguideItemAction = async (
  id: string,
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

    const result = await softDeleteDonationBoxItemUseCase({
      id,
      deletedBy: user.id,
      deletedReason,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al eliminar el ítem de caja de donación',
        data: null,
      }
    }

    return {
      success: true,
      message: 'Ítem eliminado exitosamente',
      data: result.toObject(),
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error inesperado al eliminar el ítem',
    })

    return {
      success: false,
      message,
    }
  }
}
