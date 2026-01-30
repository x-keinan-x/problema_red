'use server'

import { createSimulationUseCase, CreateSimulationUseCaseParams } from 'domain-clean/simulation/use-cases/create.use-case'
import { revalidatePath } from 'next/cache'
import { getPostgresErrorMessage } from 'utils'

export type CreateSimulationActionParams = CreateSimulationUseCaseParams

export const createSimulationAction = async (data: CreateSimulationActionParams) => {
  try {
    const result = await createSimulationUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear la simulación',
      }
    }

    revalidatePath('/simulations')

    return {
      success: true,
      message: 'Simulación creada exitosamente',
    }
  } catch (error) {
    const handled = getPostgresErrorMessage(error, {
      defaultMessage: 'Ha ocurrido un error al crear la simulación',
    })

    return {
      success: false,
      message: handled.message,
    }
  }
}
