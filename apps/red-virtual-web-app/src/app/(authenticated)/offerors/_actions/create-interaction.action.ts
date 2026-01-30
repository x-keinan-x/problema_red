'use server'

import { createOfferorInteractionLogUseCase } from 'domain-clean/offeror-interaction-log/use-cases/create.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'

import { CreateInteractionFormData } from '../_components/forms/create-interaction-schema'

export const createInteractionAction = async (offerorId: string, data: CreateInteractionFormData) => {
  try {
    const user = await getCurrentUserUseCase()
    
    if (!user) {
      throw new Error('Usuario no encontrado')
    }

    // Combinar fecha y hora en un solo campo datetime
    const combinedDateTime = `${data.interactionDate}T${data.interactionTime}:00`
    
    const result = await createOfferorInteractionLogUseCase({
      offerorId,
      interactionType: data.interactionType,
      interactionDate: combinedDateTime,
      description: data.description,
      registeredBy: user.id,
    })

    if (!result) {
      throw new Error('Error al crear la interacción')
    }

    return {
      success: true,
      message: 'Interacción registrada exitosamente',
      data: result,
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al registrar la interacción'
    if (error instanceof Error) {
      message = error.message
    }

    throw new Error(message)
  }
}
