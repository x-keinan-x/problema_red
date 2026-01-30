'use server'

import { DonationBoxItemInput } from 'database/schema'
import { createDonationBoxItemUseCase } from 'domain-clean/donation-box-item/use-cases/create.use-case'

export const createDonationBoxItemAction = async (data: DonationBoxItemInput) => {
  try {
    const result = await createDonationBoxItemUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el ítem de caja de donación',
      }
    }

    return {
      success: true,
      message: 'Ítem de caja de donación creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Error al crear el ítem de caja de donación',
    }
  }
}
