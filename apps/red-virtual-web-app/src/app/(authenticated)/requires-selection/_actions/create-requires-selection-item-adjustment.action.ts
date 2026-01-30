'use server'

import { RequiresSelectionItemAdjustmentInput } from 'database/schema'
import { createRequiresSelectionItemAdjustmentUseCase } from 'domain-clean/requires-selection-item-adjustment/use-cases/create.use-case'

export const createRequiresSelectionItemAdjustmentAction = async (
  data: RequiresSelectionItemAdjustmentInput,
) => {
  try {
    const result = await createRequiresSelectionItemAdjustmentUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el ajuste',
      }
    }

    return {
      success: true,
      message: 'Ajuste creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el ajuste',
    }
  }
}
