'use server'

import { RequiresSelectionItemInput } from 'database/schema'
import { createRequiresSelectionItemUseCase } from 'domain-clean/requires-selection-item/use-cases/create.use-case'

export const createRequiresSelectionItemAction = async (data: RequiresSelectionItemInput) => {
  try {
    const result = await createRequiresSelectionItemUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el ítem que requiere selección de la guía de despacho',
      }
    }

    return {
      success: true,
      message: 'Ítem que requiere selección de la guía de despacho creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'Error al crear el ítem que requiere selección de guía de despacho',
    }
  }
}
