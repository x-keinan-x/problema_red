'use server'

import { InternalSkuDetailInput, InternalSkuUpdate } from 'database/schema'
import { updateInternalSkuUseCase } from 'domain-clean/internal-sku/use-cases/update.use-case'
import { getPostgresErrorMessage } from 'utils/get-postgres-error-message'

export const updateInternalSkuAction = async (params: {
  internalSkuDetail: Omit<InternalSkuDetailInput, 'internalSkuId'>
  internalSku: InternalSkuUpdate
  seals?: string[]
}) => {
  try {
    const result = await updateInternalSkuUseCase({
      internalSkuDetail: params.internalSkuDetail,
      internalSku: params.internalSku,
      seals: params.seals,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el Sku interno',
      }
    }

    return {
      success: true,
      message: 'Sku interno actualizado exitosamente',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al actualizar el Sku interno',
    })

    return {
      success: false,
      message,
    }
  }
}
