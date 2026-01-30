'use server'

import { DonationBoxInput } from 'database/schema'
import { createDonationBoxUseCase } from 'domain-clean/donation-box/use-cases/create-donation-box.use-case'
import { getPostgresErrorMessage } from 'utils'

export const createDonationBoxAction = async (data: DonationBoxInput) => {
  try {
    const result = await createDonationBoxUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear caja de donación',
      }
    }

    return {
      success: true,
      message: 'Caja de donación creada exitosamente',
    }
  } catch (error) {
    const { message } = getPostgresErrorMessage(error, {
      defaultMessage: 'Error al crear caja de donación',
    })

    return {
      success: false,
      message,
    }
  }
}
