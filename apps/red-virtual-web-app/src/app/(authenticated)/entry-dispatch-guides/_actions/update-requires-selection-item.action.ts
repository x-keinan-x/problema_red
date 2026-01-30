'use server'

import { RequiresSelectionItemUpdate } from 'database/schema'
import { updateRequiresSelectionItemUseCase } from 'domain-clean/requires-selection-item/use-cases/update.use-case'

export const updateRequiresSelectionItemAction = async (data: RequiresSelectionItemUpdate) => {
  try {
    const result = await updateRequiresSelectionItemUseCase(data)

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
