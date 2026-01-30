'use server'

import { InternalSkuDetailInput, InternalSkuInput } from 'database/schema'
import { createInternalSkuUseCase } from 'domain-clean/internal-sku/use-cases/create.use-case'

export const createInternalSkuAction = async (params: {
  internalSkuDetail: Omit<InternalSkuDetailInput, 'internalSkuId'>
  internalSku: InternalSkuInput
  seals?: string[]
}) => {
  try {
    const result = await createInternalSkuUseCase(params)

    if (!result) {
      return {
        success: false,
        message: 'Error al el Sku interno de despacho',
      }
    }

    return {
      success: true,
      message: 'Sku interno creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el Sku interno',
    }
  }
}
