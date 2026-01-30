'use server'

import { EntryDispatchGuideInput, MaterialInput } from 'database/schema'
import { createEntryDispatchGuideWithMaterialsUseCase } from 'domain-clean/entry-dispatch-guide/use-cases/create-with-materials.use-case'

export const createEntryDispatchGuideAction = async (params: {
  entryDispatchGuide: EntryDispatchGuideInput
  materials?: Omit<MaterialInput, 'entryDispatchGuideId'>[]
}) => {
  try {
    const result = await createEntryDispatchGuideWithMaterialsUseCase(params)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear la guía de despacho',
      }
    }

    return {
      success: true,
      message: 'Guía de despacho creada exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear la guía de despacho',
    }
  }
}
