'use server'

import { InventoryAdjustmentStatus } from 'domain-clean/enums'
import { updateInventoryAdjustmentGroupStatusUseCase } from 'domain-clean/inventory-adjustment-group/use-cases/update-status.use-case'

export const updateInventoryAdjustmentGroupStatusAction = async (
  id: string,
  status: InventoryAdjustmentStatus,
  rejectedReason?: string,
) => {
  try {
    const result = await updateInventoryAdjustmentGroupStatusUseCase(id, status, rejectedReason)

    if (!result) {
      return {
        success: false,
        message: 'Error al actualizar el estado del grupo de ajustes',
      }
    }

    return {
      success: true,
      message: 'Estado de grupo de ajustes actualizado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'Error al actualizar el estado del grupo de ajustes',
    }
  }
}
