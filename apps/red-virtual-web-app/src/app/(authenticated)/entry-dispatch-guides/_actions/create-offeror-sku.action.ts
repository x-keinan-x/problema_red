'use server'

import { createOfferorSkuUseCase } from 'domain-clean/offeror-sku/use-cases/create.use-case'

export const createOfferorSkuAction = async (data: {
  code: string
  internalSkuId: string
  offerorId: string
}) => {
  try {
    const result = await createOfferorSkuUseCase(data)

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
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el Sku de oferente',
    }
  }
}
