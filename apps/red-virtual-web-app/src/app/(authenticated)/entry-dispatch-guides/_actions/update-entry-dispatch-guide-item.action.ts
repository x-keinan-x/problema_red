'use server'

import { EntryDispatchGuideItemUpdate } from 'database/schema'
import { updateEntryDispatchGuideItemUseCase } from 'domain-clean/entry-dispatch-guide-item/use-cases/update.use-case'

export const updateEntryDispatchGuideItemAction = async (data: EntryDispatchGuideItemUpdate) => {
  try {
    const result = await updateEntryDispatchGuideItemUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el ítem de la guía de despacho',
      }
    }

    return {
      success: true,
      message: 'Ítem de guía de despacho actualizado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Error al actualizar el ítem de guía de despacho',
    }
  }
}
