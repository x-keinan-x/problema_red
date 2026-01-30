import { CarrierTripCharge, CarrierTripType } from 'domain-clean/enums'
import { z } from 'zod'

export const createCarrierTripFormSchema = z.object({
  offerorId: z.string().min(1, 'Oferente es requerido'),
  offerorStoreId: z.string().min(1, 'Local es requerido'),
  carrierName: z.string().min(1, 'Nombre del transporte es requerido'),
  quantity: z.number().min(1, 'Cantidad debe ser mayor a 0'),
  charge: z.nativeEnum(CarrierTripCharge, { required_error: 'Carga es requerida' }),
  detail: z.string().min(1, 'Detalle es requerido'),
  type: z.nativeEnum(CarrierTripType, { required_error: 'Tipo es requerido' }),
  dueDate: z.string().min(1, 'Fecha de vencimiento es requerida'),
  scheduledDate: z.string().min(1, 'Día programado es requerido'),
  scheduledTime: z.string().min(1, 'Horario es requerido'),
})

export type CreateCarrierTripFormSchema = z.infer<typeof createCarrierTripFormSchema>
