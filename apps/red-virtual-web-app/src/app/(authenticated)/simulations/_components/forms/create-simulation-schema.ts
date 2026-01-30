import { SimulationType } from 'domain-clean/enums'
import { z } from 'zod'

export const createSimulationFormSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  type: z.nativeEnum(SimulationType, {
    errorMap: () => ({ message: 'El tipo es requerido' }),
  }),
  fromDate: z.date({
    required_error: 'La fecha de inicio es requerida',
  }),
  toDate: z.date({
    required_error: 'La fecha de fin es requerida',
  }),
  centerGroupIds: z.array(z.string()).min(1, 'Debe seleccionar al menos un grupo de centros'),
  warehouseInventoryItemIds: z.array(z.string()).min(1, 'Debe seleccionar al menos un item de inventario'),
})

export type CreateSimulationSchema = z.infer<typeof createSimulationFormSchema>
