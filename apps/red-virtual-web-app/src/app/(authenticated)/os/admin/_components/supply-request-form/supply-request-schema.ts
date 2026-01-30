import { CenterSupplyRequestType, DistributionChannel } from 'domain-clean/enums'
import { z } from 'zod'

export const supplyRequestFormSchema = z.object({
  type: z.nativeEnum(CenterSupplyRequestType, {
    required_error: 'El tipo es requerido',
  }),
  channel: z.nativeEnum(DistributionChannel, {
    required_error: 'El canal es requerido',
  }),
  withdrawalDate: z.date({
    required_error: 'La fecha de retiro es requerida',
  }),
  centerId: z.string().uuid({
    message: 'El centro no es válido',
  }),
  withdrawalTime: z.string().min(1, {
    message: 'La hora de retiro es requerida',
  }),
  daysCovered: z.number().min(1, {
    message: 'Los días cubiertos son requeridos',
  }),
})

export type SupplyRequestFormSchema = z.infer<typeof supplyRequestFormSchema>
