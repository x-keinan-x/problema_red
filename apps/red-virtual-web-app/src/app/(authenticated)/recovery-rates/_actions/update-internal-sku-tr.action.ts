'use server'

import { InternalSkuUpdate } from 'database/schema'
import { updateInternalSkuTRUseCase } from 'domain-clean/internal-sku/use-cases'
import { revalidatePath } from 'next/cache'

export const updateInternalSkuTRAction = async (data: InternalSkuUpdate, skuGloss?: string) => {
  try {
    if (!data.id) {
      throw new Error('ID is required for update')
    }

    const result = await updateInternalSkuTRUseCase({
      id: data.id,
      recoveryRate: data.recoveryRate ?? undefined,
      recoveryRateDeletedReason: data.recoveryRateDeletedReason ?? undefined,
      skuGloss,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar la tasa de recuperación',
      }
    }

    revalidatePath('/recovery-rates')

    return {
      success: true,
      message: 'Tasa de recuperación actualizado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar la tasa de recuperación'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
