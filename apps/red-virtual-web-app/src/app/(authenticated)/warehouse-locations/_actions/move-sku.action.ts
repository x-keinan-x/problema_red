'use server'

import {
  createWarehouseInventoryItemLocationHistoryUseCase,
} from 'domain-clean/warehouse-inventory-item-location-history/use-cases/create-warehouse-inventory-item-location-history.use-case'
import { revalidatePath } from 'next/cache'

export const moveSkuAction = async (data: {
  warehouseInventoryItemId: string
  fromLocationId: string
  toLocationId: string
  toSublocationId?: string
  fromSublocationId: string
}) => {
  try {
    const result = await createWarehouseInventoryItemLocationHistoryUseCase(data)

    if (!result) {
      return {
        success: false,
        message: 'Error al mover el SKU',
      }
    }

    revalidatePath('/warehouse-locations')

    return {
      success: true,
      message: 'SKU movido exitosamente',
    }
  } catch (error) {
    let message = 'Ha ocurrido un error al mover el SKU'
    if (error instanceof Error) {
      message = error.message
    }

    return {
      success: false,
      message,
    }
  }
}
