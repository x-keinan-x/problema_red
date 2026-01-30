'use server'

import { createOfferorSkuWithIncomingSkuLogicUseCase } from 'domain-clean/offeror-sku/use-cases/create-with-incoming-sku-logic.use-case'
import { getPostgresErrorMessage } from 'utils'

export const createOfferorSkuWithIncomingSkuLogicAction = async (data: {
  code: string
  internalSkuId: string
  offerorId: string
  incomingSkuId: string
}) => {
  try {
    const result = await createOfferorSkuWithIncomingSkuLogicUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el Sku de oferente',
      }
    }

    return {
      success: true,
      message: 'Sku de oferente creado exitosamente',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al crear el Sku de oferente',
    })

    return {
      success: false,
      message,
    }
  }
}
