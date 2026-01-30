import { AdjustmentType } from 'domain-clean/enums'

import { dbClient } from '../db-client'
import { inventoryAdjustmentReasonTable } from '../schema'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const inventoryAdjustmentReasonsToInsert: any[] = [
  { label: 'Merma de inventario por producto dañado', adjustmentType: AdjustmentType.NEGATIVE },
  { label: 'Merma de inventario por producto faltante', adjustmentType: AdjustmentType.NEGATIVE },
  { label: 'Merma de inventario por producto vencido', adjustmentType: AdjustmentType.NEGATIVE },
  { label: 'Producto con fechas diferentes', adjustmentType: AdjustmentType.POSITIVE },
  { label: 'Producto encontrado', adjustmentType: AdjustmentType.POSITIVE },
  { label: 'Producto mal entregado', adjustmentType: AdjustmentType.POSITIVE },
  { label: 'Producto mal ingresado', adjustmentType: AdjustmentType.POSITIVE },
]

const seed = async () => {
  await dbClient
    .insert(inventoryAdjustmentReasonTable)
    .values(inventoryAdjustmentReasonsToInsert)
    .onConflictDoNothing()
}

export default seed
