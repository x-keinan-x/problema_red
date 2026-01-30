'use server'

import { EntryDispatchGuideItemInput } from 'database/schema'
import { createEntryDispatchGuideItemWithWarehouseInventoryItemUseCase } from 'domain-clean/entry-dispatch-guide-item/use-cases/create-with-warehouse-inventory-item.use-case'

export const addRequiresSelectionItemAction = async (data: EntryDispatchGuideItemInput) => {
  try {
    const result = await createEntryDispatchGuideItemWithWarehouseInventoryItemUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al crear el ítem de inventario',
      }
    }

    return {
      success: true,
      message: 'Ítem de inventario creado exitosamente',
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Error al crear el ítem de inventario',
    }
  }
}
