'use server'

import { updateOfferStatusUseCase, UpdateOfferStatusParams } from 'domain-clean/offer/use-cases/update-offer-status.use-case'
import { revalidatePath } from 'next/cache'

export const updateOfferStatusAction = async (params: UpdateOfferStatusParams) => {
  try {
    const offer = await updateOfferStatusUseCase(params)

    revalidatePath('/home')
    revalidatePath('/os/channel-boxes')

    if (!offer) {
      return {
        success: false,
        message: 'Error al actualizar la oferta',
        data: null,
      }
    }

    return {
      success: true,
      message: 'Oferta actualizada exitosamente',
      data: null,
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error interno del servidor',
      data: null,
    }
  }
}
