import { DispatchGuideType } from 'domain-clean/enums'
import { z } from 'zod'

export const createRecoveryRateExemptionRequestFormSchema = z.object({
  guideType: z.nativeEnum(DispatchGuideType, {
    required_error: 'El tipo de guía es requerido',
  }),
  guideNumber: z.coerce
    .number({ invalid_type_error: 'Debe ser un número' })
    .min(1, { message: 'La cantidad debe ser mayor que 0' }),
  reason: z.string().optional(),
})

export type CreateRecoveryRateExemptionRequestSchema = z.infer<
  typeof createRecoveryRateExemptionRequestFormSchema
>
