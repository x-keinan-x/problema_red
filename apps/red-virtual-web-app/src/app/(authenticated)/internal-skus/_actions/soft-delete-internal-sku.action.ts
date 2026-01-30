'use server'

import { softDeleteInternalSkuUseCase } from 'domain-clean/internal-sku/use-cases/soft-delete.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { getPostgresErrorMessage } from 'utils/get-postgres-error-message'

export const softDeleteInternalSkuAction = async (id: string, deletedReason?: string) => {
  try {
    const user = await getCurrentUserUseCase()

    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
        data: null,
      }
    }

    const result = await softDeleteInternalSkuUseCase({
      id,
      deletedBy: user.id,
      deletedReason,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al eliminar el SKU interno',
        data: null,
      }
    }

    return {
      success: true,
      message: 'SKU interno eliminado exitosamente',
      data: result,
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al eliminar el SKU interno',
    })

    return {
      success: false,
      message,
      data: null,
    }
  }
}
