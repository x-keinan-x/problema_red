'use server'

import { updateEntryDispatchGuideManyUseCase } from 'domain-clean/entry-dispatch-guide/use-cases/update-many.use-case'
import { revalidatePath } from 'next/cache'

export const notRequireCertificateAction = async (entryDispatchGuideIds: string[]) => {
  try {
    const result = await updateEntryDispatchGuideManyUseCase(entryDispatchGuideIds, false)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar las guías',
      }
    }

    revalidatePath('/pending-certificates')

    return {
      success: true,
      message: 'Guías actualizadas exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al actualizar las guías'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
