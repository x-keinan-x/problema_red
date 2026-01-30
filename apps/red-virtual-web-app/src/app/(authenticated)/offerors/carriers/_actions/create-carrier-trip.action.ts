'use server'

import { createCarrierTripUseCase, CreateCarrierTripUseCaseParams } from 'domain-clean/carrier-trip/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'

export const createCarrierTripAction = async (data: CreateCarrierTripUseCaseParams) => {
  try {
    const result = await createCarrierTripUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el transporte',
      }
    }

    revalidatePath('/offerors/carriers')

    return {
      success: true,
      message: 'Transporte creado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al crear el transporte'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
