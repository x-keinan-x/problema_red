import { DistributionChannel } from 'domain-clean/enums'
import { z } from 'zod'

export const createCenterGroupFormSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  distributionChannel: z.nativeEnum(DistributionChannel, {
    errorMap: () => ({ message: 'El canal es requerido' }),
  }),
})

export type CreateCenterGroupSchema = z.infer<typeof createCenterGroupFormSchema>
