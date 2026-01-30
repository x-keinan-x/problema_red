'use server'

import { EntryDispatchGuideItemInput } from 'database/schema'
import { createEntryDispatchGuideItemUseCase } from 'domain-clean/entry-dispatch-guide-item/use-cases/create.use-case'

export const createEntryDispatchGuideItemAction = async (data: EntryDispatchGuideItemInput) => {
  try {
    const result = await createEntryDispatchGuideItemUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el ítem de la guía de despacho',
      }
    }

    return {
      success: true,
      message: 'Ítem de guía de despacho creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Error al crear el ítem de guía de despacho',
    }
  }
}
