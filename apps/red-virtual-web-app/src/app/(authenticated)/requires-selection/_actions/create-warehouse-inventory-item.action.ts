'use server'

import { WarehouseInventoryItemInput } from 'database/schema'
import { createWartehousInventoryItemUseCase } from 'domain-clean/warehouse-inventory-item/use-cases/create.use-case'

export const createItemsGroupAction = async (data: WarehouseInventoryItemInput) => {
  try {
    const result = await createWartehousInventoryItemUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el grupo de ítems',
      }
    }

    return {
      success: true,
      message: 'Grupo de ítems creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el grupo de ítems',
    }
  }
}
