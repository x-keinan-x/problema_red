'use server'

import { AdjustmentType } from 'domain-clean/enums'
import { createInventoryAdjustmentGroupUseCase } from 'domain-clean/inventory-adjustment-group/use-cases/create.use-case'

import { InventoryAdjustmentPreValidationColumns } from '../_components/inventory-adjustment-pre-validation-list.columns'

export const createInventoryAdjustmentGroupAction = async (
  data: InventoryAdjustmentPreValidationColumns[],
  adjustmentType: AdjustmentType,
) => {
  try {
    const result = await createInventoryAdjustmentGroupUseCase(data, adjustmentType)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el grupo de ajustes',
      }
    }

    return {
      success: true,
      message: 'Grupo de ajustes creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el grupo de ajustes',
    }
  }
}
