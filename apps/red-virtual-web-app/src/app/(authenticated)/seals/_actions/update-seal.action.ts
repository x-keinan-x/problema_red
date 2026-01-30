'use server'

import { SealUpdate } from 'database/schema'
import { updateSealUseCase } from 'domain-clean/seal/use-cases/update.use-case'
import { getCurrentUserUseCase } from 'domain-clean/user/use-cases'
import { revalidatePath } from 'next/cache'

type UpdateSealActionInput = Omit<SealUpdate, 'id'> & { id?: string }

export const updateSealAction = async (data: UpdateSealActionInput) => {
  try {
    if (!data.id) {
      throw new Error('ID is required for update')
    }

    const user = await getCurrentUserUseCase()

    if (!user) {
      return {
        success: false,
        message: 'Usuario no encontrado',
      }
    }

    const result = await updateSealUseCase({
      ...data,
      id: data.id,
    })

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el sello',
      }
    }

    revalidatePath('/seals')

    return {
      success: true,
      message: 'Sello actualizado exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar el sello'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
