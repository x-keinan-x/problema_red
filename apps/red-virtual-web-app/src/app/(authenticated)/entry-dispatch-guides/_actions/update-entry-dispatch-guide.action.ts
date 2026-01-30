'use server'

import { EntryDispatchGuideUpdate } from 'database/schema'
import { updateEntryDispatchGuideUseCase } from 'domain-clean/entry-dispatch-guide/use-cases/update.use-case'

export const updateEntryDispatchGuideAction = async (params: EntryDispatchGuideUpdate) => {
  try {
    const result = await updateEntryDispatchGuideUseCase(params)

    if (!result) {
      return {
        success: false,
        message: 'Error al editar la guía de despacho',
      }
    }

    return {
      success: true,
      message: 'Guía de despacho editada exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al editar la guía de despacho',
    }
  }
}
