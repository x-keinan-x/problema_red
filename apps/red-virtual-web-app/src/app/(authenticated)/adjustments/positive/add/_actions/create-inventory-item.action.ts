'use server'

import {
  createEntryDispatchGuideItemWithAdjustmentUseCase,
  CreateEntryDispatchGuideItemWithAdjustmentUseCaseParams,
} from 'domain-clean/entry-dispatch-guide-item/use-cases/create-with-adjustment.use-case'

export const createInventoryItemAction = async (
  params: CreateEntryDispatchGuideItemWithAdjustmentUseCaseParams,
) => {
  try {
    const result = await createEntryDispatchGuideItemWithAdjustmentUseCase(params)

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
