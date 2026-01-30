'use server'

import { DonationBoxItemUpdate } from 'database/schema'
import { updateDonationBoxItemUseCase } from 'domain-clean/donation-box-item/use-cases/update.use-case'
import { getPostgresErrorMessage } from 'utils'

export const updateDonationBoxItemAction = async (data: DonationBoxItemUpdate) => {
  try {
    const result = await updateDonationBoxItemUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el ítem de la caja de donación',
      }
    }

    return {
      success: true,
      message: 'Ítem de caja de donación actualizado exitosamente',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error al actualizar el ítem de caja de donación',
    })

    return {
      success: false,
      message,
    }
  }
}
